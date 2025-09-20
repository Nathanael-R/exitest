import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/lib/useAuth";
import {
  applyActionCode,
  reload,
  sendEmailVerification,
  signOut as fbSignOut,
} from "firebase/auth";
import { CheckCircle2, Mail, RefreshCw } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuthStore } from "@/lib/authStore";

export default function VerifyEmail() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const loc = useLocation();
  const params = useMemo(() => new URLSearchParams(loc.search), [loc.search]);
  const oobCode = params.get("oobCode");

  const [status, setStatus] = useState<
    "idle" | "applying" | "applied" | "resent" | "error"
  >(oobCode ? "applying" : "idle");
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function run() {
      if (!oobCode) return;
      try {
        await applyActionCode(auth, oobCode);
        if (!cancelled) {
          setStatus("applied");
          setMessage("Email verified. Redirecting…");
          if (auth.currentUser) await reload(auth.currentUser);
          setTimeout(() => {
            const currentRole = useAuthStore.getState().role;
            const target = currentRole === "admin" ? "/admin-dashboard" : "/student-dashboard";
            navigate(target, { replace: true });
          }, 800);
        }
      } catch (e) {
        if (!cancelled) {
          const code = (e as { code?: string; message?: string })?.code;
          const msg = (e as { message?: string })?.message;
          setStatus("error");
          setMessage(
            `Invalid or expired verification link${code ? ` (${code})` : ""}. ${
              msg ?? "Request a new one."
            }`
          );
        }
      }
    }
    run();
    return () => {
      cancelled = true;
    };
  }, [oobCode, navigate]);

  async function resend() {
    if (!auth.currentUser) return;
    try {
      await sendEmailVerification(auth.currentUser);
      setStatus("resent");
      setMessage("Verification email sent. Check your inbox.");
    } catch (e) {
      const code = (e as { code?: string; message?: string })?.code;
      const msg = (e as { message?: string })?.message;
      setStatus("error");
      setMessage(
        `Failed to send verification email${code ? ` (${code})` : ""}. ${
          msg ?? "Try again later."
        }`
      );
    }
  }

  async function goToSignup() {
    try {
      await fbSignOut(auth);
    } catch (err) {
      console.warn("Sign out before signup failed", err);
    }
    navigate("/signup", { replace: true });
  }

  async function goToLogin() {
    try {
      await fbSignOut(auth);
    } catch (err) {
      console.warn("Sign out before login failed", err);
    }
    navigate("/login", { replace: true });
  }

  const email = user?.email;
  const isVerified = !!user?.emailVerified;

  return (
    <div className="w-full bg-black/70 bg-blend-overlay text-white bg-[url('/admin-dash-bg.png')] bg-cover bg-center bg-no-repeat ">
      <div className="mx-auto size-full border border-white/30 rounded-4xl flex flex-col items-center justify-center py-16">
        <p className="font-semibold tracking-wider font-zendot text-center mb-4 text-xl">
          EXIDEUS
        </p>
        <Card className="w-lg bg-transparent border-white/10 backdrop-blur-md">
          <CardHeader className="flex flex-col items-center gap-4">
            <div className="border p-2 rounded-full">
              {isVerified ? (
                <CheckCircle2 className="text-emerald-400" />
              ) : (
                <Mail className="text-white" />
              )}
            </div>
            <CardTitle className="text-white text-xl font-orbitron font-medium">
              {isVerified ? "Email Verified" : "Verify your email"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {message && (
              <div className="mb-3 text-sm text-white/90">{message}</div>
            )}
            {!isVerified ? (
              <div className="space-y-4">
                <p className="text-sm text-white/80">
                  We sent a verification link to{" "}
                  <Label className="font-semibold">{email}</Label>. Open it to
                  activate your account.
                </p>
                <div className="flex gap-2">
                  <Button
                    onClick={resend}
                    className="rounded-xl bg-white text-black hover:bg-white/90"
                    disabled={status === "applying"}
                  >
                    <RefreshCw className="size-4 mr-2" /> Resend email
                  </Button>
                  <Button
                    onClick={() => window.location.reload()}
                    variant="outline"
                    className="rounded-xl border-white/20 text-black hover:bg-white/10"
                  >
                    I’ve verified — Refresh
                  </Button>
                </div>
                <p className="text-xs text-white/60">
                  Wrong email?{" "}
                  <button
                    className="underline hover:text-white"
                    onClick={goToSignup}
                  >
                    Create again
                  </button>{" "}
                  or{" "}
                  <button
                    className="underline hover:text-white"
                    onClick={goToLogin}
                  >
                    Sign in
                  </button>
                  .
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-white/80">
                  Your email is verified. You can proceed.
                </p>
                <Button
                  className="rounded-xl bg-white text-black hover:bg-white/90"
                  onClick={() => {
                    const currentRole = useAuthStore.getState().role;
                    const target = currentRole === "admin" ? "/admin-dashboard" : "/student-dashboard";
                    navigate(target);
                  }}
                >
                  Go to dashboard
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
