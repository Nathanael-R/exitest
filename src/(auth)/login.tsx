import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { zodResolver } from "@hookform/resolvers/zod";
import { Key } from "lucide-react";
import type { Resolver } from "react-hook-form";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { app } from "@/lib/firebase";
import { useLogin } from "@/hooks/useLogin";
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
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema) as unknown as Resolver<LoginForm>,
    defaultValues: { email: "", password: "" },
  });

  const auth = getAuth(app);
  const { login, isLoading: authLoading, error: authError } = useLogin(auth);

  async function onSubmit(data: LoginForm) {
    const sanitize = (str: string) => removeControlChars(str).trim();
    const payload = {
      email: sanitize(data.email).toLowerCase(),
      password: sanitize(data.password),
    };

    try {
      //await login(payload.email, payload.password);
      signInWithEmailAndPassword(auth, payload.email, payload.password)
        .then((userCredential) => {
          const user = userCredential.user;
          console.log("user", user);
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          console.log("error message", errorMessage, errorCode);
        });
    } catch (err) {
      console.error("Login error", err);
      throw err;
    }
    return;
  }

  return (
    <div className="w-full bg-black/70  bg-blend-overlay text-white bg-[url('/admin-dash-bg.png')] bg-cover bg-center bg-no-repeat ">
      <div className="mx-auto size-full border border-white/30 rounded-4xl flex flex-col items-center justify-center">
        <p className="font-semibold tracking-wider font-zendot text-center mb-4 text-xl">
          EXIDEUS
        </p>
        <Card className="w-lg bg-transparent border-white/10 backdrop-blur-md">
          <CardHeader className="flex flex-col items-center gap-7">
            <div className="border p-2 rounded-full">
              <Key className="text-white" />
            </div>
            <CardTitle className="text-white text-xl font-orbitron font-medium">
              Neural Link Login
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
                  Email
                </Label>
                <Input
                  id="email"
                  placeholder="you@company.com"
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
                  Password
                </Label>
                <Input
                  id="password"
                  placeholder="••••••••"
                  type="password"
                  {...register("password")}
                  aria-invalid={errors.password ? "true" : "false"}
                  className="mt-1 text-white"
                />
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
                  {isSubmitting || authLoading ? "Signing in..." : "Sign in"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
