import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLogin } from "@/hooks/useLogin";
import { clearUserRoleCache } from "@/lib/authRole";
import { useAuthStore } from "@/lib/authStore";
import { auth, db } from "@/lib/firebase";
import { getTenantFromHostname } from "@/lib/tenant";
import { useAuth } from "@/lib/useAuth";
import { zodResolver } from "@hookform/resolvers/zod";
import type { User } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { Eye, EyeOff, Key } from "lucide-react";
import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { toast } from "sonner";
import type { Resolver } from "react-hook-form";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { z } from "zod";
const loginSchema = z.object({
  email: z.preprocess((v) => {
    if (typeof v !== "string") return v;
    const cleaned = removeControlChars(v);
    return cleaned.trim().toLowerCase();
  }, z.string().min(1, { message: "Email is required" })),
  password: z.preprocess((v) => {
    if (typeof v !== "string") return v;
    return removeControlChars(v).trim();
  }, z.string().min(6, { message: "Password must be at least 6 characters" })),
});

type LoginForm = z.infer<typeof loginSchema>;

function removeControlChars(s: string) {
  let out = "";
  for (let i = 0; i < s.length; i++) {
    const code = s.charCodeAt(i);
    if ((code >= 32 && code !== 127) || code > 127) out += s[i];
  }
  return out;
}

export default function Login() {
  const { t } = useTranslation();
  const { user, initializing } = useAuth();
  const role = useAuthStore((s) => s.role);
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    getValues,
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema) as unknown as Resolver<LoginForm>,
    defaultValues: { email: "", password: "" },
  });

  const navigate = useNavigate();
  const { login, isLoading: authLoading, error: authError } = useLogin(auth);
  const [sendingReset, setSendingReset] = useState(false);

  async function onSubmit(data: LoginForm) {
    const sanitize = (str: string) => removeControlChars(str).trim();
    const payload = {
      email: sanitize(data.email).toLowerCase(),
      password: sanitize(data.password),
    };

    try {
      const cred = await login(payload.email, payload.password);
      const loggedInUser =
        (cred as unknown as { user?: User })?.user ?? auth.currentUser;
      const verified = !!loggedInUser?.emailVerified;
      if (!verified) {
        navigate("/verify-email", { replace: true });
        return;
      }
      const user = loggedInUser ?? auth.currentUser;
      if (!user) {
        return;
      }
      // First check if the user exists in the admins collection
      const adminDoc = await getDoc(doc(db, "admins", user.uid));
      if (adminDoc.exists()) {
        useAuthStore.setState({ role: "admin" });
        try {
          clearUserRoleCache(user.uid);
        } catch (e) {
          console.warn("role cache clear failed", e);
        }
        navigate("/user-redirect", { replace: true });
        return;
      }

      const userDoc = await getDoc(doc(db, "students", user.uid));
      if (userDoc.exists()) {
        const userData = userDoc.data();
        if (userData.deactivated) {
          await auth.signOut();
          navigate("/deactivated", { replace: true });
          return;
        }
        useAuthStore.setState({ role: userData.role || "student" });
        try {
          clearUserRoleCache(user.uid);
        } catch (e) {
          console.warn("role cache clear failed", e);
        }
        console.log("User role:", userData.role);
        if (userData.role === "student") {
          const target = "/student-dashboard";
          navigate(target, { replace: true });
        } else {
          const target = "/user-redirect";
          navigate(target, { replace: true });
        }
      } else {
        const tenant = getTenantFromHostname(window.location.hostname);
        const studentData: Record<string, unknown> = {
          displayName: user.displayName,
          role: "student",
          email: user.email,
        };
        if (tenant) studentData.avatar = tenant;
        await setDoc(doc(db, "students", user.uid), studentData);
        try {
          clearUserRoleCache(user.uid);
        } catch (e) {
          console.warn("role cache clear failed", e);
        }
        useAuthStore.setState({ role: "student" });
        navigate("/student-dashboard", { replace: true });
      }
    } catch (err) {
      console.error("Login error", err);
    }
    return;
  }

  // Only redirect automatically after auth initialization when we know the user's role.
  // If role isn't loaded yet we should wait — otherwise we briefly flash the generic redirect page.
  if (!initializing && user?.emailVerified && role != null) {
    const target = role === "student" ? "/student-dashboard" : "/user-redirect";
    return <Navigate to={target} replace />;
  }
  if (!initializing && user && !user.emailVerified)
    return <Navigate to="/verify-email" replace />;

  return (
    <div className="w-full bg-black/70  bg-blend-overlay text-white bg-[url('/admin-dash-bg.png')] bg-cover bg-center bg-no-repeat ">
      <div className="mx-auto size-full border border-white/30 rounded-4xl flex flex-col items-center justify-center">
        <p className="font-semibold tracking-wider font-zendot text-center mb-4 text-xl">
          {t("app.brand")}
        </p>
        <Card className="md:w-lg bg-transparent border-white/10 backdrop-blur-md">
          <CardHeader className="flex flex-col items-center gap-7">
            <div className="border p-2 rounded-full">
              <Key className="text-white" />
            </div>
            <CardTitle className="text-white text-xl font-orbitron font-medium">
              {t("auth.login.title")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {authError && (
                <div className="text-sm text-rose-400">
                  {String((authError as Error).message || authError)}
                </div>
              )}
              <div>
                <Label htmlFor="email" className="text-sm text-white/90">
                  {t("common.email")}
                </Label>
                <Input
                  id="email"
                  placeholder={t("common.placeholderEmail")}
                  type="email"
                  {...register("email")}
                  aria-invalid={errors.email ? "true" : "false"}
                  className="mt-1 text-white"
                />
                {errors.email && (
                  <p className="text-sm text-rose-400 mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="password" className="text-sm text-white/90">
                  {t("common.password")}
                </Label>
                <div className="relative mt-1">
                  <Input
                    id="password"
                    placeholder="••••••••"
                    type={showPassword ? "text" : "password"}
                    {...register("password")}
                    aria-invalid={errors.password ? "true" : "false"}
                    className="text-white pr-10"
                  />
                  <button
                    type="button"
                    aria-label={
                      showPassword
                        ? t("common.hidePassword")
                        : t("common.showPassword")
                    }
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-white/80 hover:text-white"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-sm text-rose-400 mt-1">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between">
                <Button
                  type="submit"
                  className="w-full rounded-xl bg-white text-black hover:bg-white/90 font-semibold"
                  disabled={isSubmitting || authLoading}
                >
                  {isSubmitting || authLoading
                    ? t("auth.login.signingIn")
                    : t("auth.login.submit")}
                </Button>
              </div>
              <div className="mt-3 flex justify-center">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="text-white/90 underline"
                  onClick={async () => {
                    const email = String(getValues("email") || "").trim();
                    if (!email) {
                      toast(t("auth.forgotPassword.enterEmail"));
                      return;
                    }
                    try {
                      setSendingReset(true);
                      await sendPasswordResetEmail(auth, email);
                      toast(t("auth.forgotPassword.sent"));
                    } catch (e) {
                      console.error(e);
                      toast(t("auth.forgotPassword.failed"));
                    } finally {
                      setSendingReset(false);
                    }
                  }}
                  disabled={sendingReset}
                >
                  {sendingReset
                    ? t("auth.forgotPassword.sending")
                    : t("auth.forgotPassword.title")}
                </Button>
              </div>
              <p className="text-sm text-white/80 text-center">
                {t("auth.login.noAccount")}{" "}
                <Link to="/signup" className="underline hover:text-white">
                  {t("app.signup")}
                </Link>
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
