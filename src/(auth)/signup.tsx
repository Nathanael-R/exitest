import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSignup } from "@/hooks/useSignup";
import { clearUserRoleCache } from "@/lib/authRole";
import { useAuthStore } from "@/lib/authStore";
import { auth, db } from "@/lib/firebase";
import { getTenantFromHostname } from "@/lib/tenant";
import { useAuth } from "@/lib/useAuth";
import { zodResolver } from "@hookform/resolvers/zod";
import { doc, setDoc } from "firebase/firestore";
import { Eye, EyeOff } from "lucide-react";
import { useMemo, useState } from "react";
import { PersonaSelect } from "@/components/conversation-analysis/persona-select";
import type { ConversationPersona } from "@/data/fetchers/conversation-analysis-fetchers";
import { IANATimezones } from "@/data/timezones";
import type { Resolver } from "react-hook-form";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import LanguageSwitcher from "@/components/language-switcher";

const signupSchema = z
  .object({
    displayName: z.preprocess((v) => {
      if (typeof v !== "string") return v;
      return removeControlChars(v).trim();
    }, z.string().min(1, { message: "Display name is required" })),
    email: z.preprocess((v) => {
      if (typeof v !== "string") return v;
      const cleaned = removeControlChars(v);
      return cleaned.trim().toLowerCase();
    }, z.string().min(1, { message: "Email is required" })),
    password: z.preprocess((v) => {
      if (typeof v !== "string") return v;
      return removeControlChars(v).trim();
    }, z.string().min(6, { message: "Password must be at least 6 characters" })),
    confirmPassword: z.preprocess((v) => {
      if (typeof v !== "string") return v;
      return removeControlChars(v).trim();
    }, z.string().min(6, { message: "Confirm your password" })),
    timezone: z.string().min(1, { message: "Timezone is required" }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

type SignupForm = z.infer<typeof signupSchema>;

function removeControlChars(s: string) {
  let out = "";
  for (let i = 0; i < s.length; i++) {
    const code = s.charCodeAt(i);
    if ((code >= 32 && code !== 127) || code > 127) out += s[i];
  }
  return out;
}

export default function Signup() {
  const { t } = useTranslation();
  const { user, initializing } = useAuth();
  const role = useAuthStore((s) => s.role);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [persona, setPersona] = useState<ConversationPersona>("salesperson");
  const [timezone, setTimezone] = useState<string>(
    Intl.DateTimeFormat().resolvedOptions().timeZone
  );
  const [timezoneSearch, setTimezoneSearch] = useState("");
  const availableTimezones = useMemo(() => {
    const intl = Intl as typeof Intl & {
      supportedValuesOf?: (key: "timeZone") => string[];
    };
    try {
      const supported = intl.supportedValuesOf?.("timeZone");
      if (supported && supported.length > 0) {
        return supported;
      }
    } catch (error) {
      console.warn(
        "Failed to resolve Intl.supportedValuesOf('timeZone')",
        error
      );
    }
    return IANATimezones;
  }, []);
  const filteredTimezones = useMemo(() => {
    const query = timezoneSearch.trim().toLowerCase();
    if (!query) {
      return availableTimezones;
    }
    return availableTimezones.filter((tz) => tz.toLowerCase().includes(query));
  }, [availableTimezones, timezoneSearch]);
  const form = useForm<SignupForm>({
    resolver: zodResolver(signupSchema) as unknown as Resolver<SignupForm>,
    defaultValues: {
      displayName: "",
      email: "",
      password: "",
      confirmPassword: "",
      timezone,
    },
  });
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  const navigate = useNavigate();
  const { signup, isLoading: authLoading, error: authError } = useSignup(auth);

  async function onSubmit(data: SignupForm) {
    const sanitize = (str: string) => removeControlChars(str).trim();
    const payload = {
      displayName: sanitize(data.displayName),
      email: sanitize(data.email).toLowerCase(),
      password: sanitize(data.password),
    };

    try {
      const selectedTimezone = data.timezone || timezone;
      await signup(payload.email, payload.password, payload.displayName);
      const tenant = getTenantFromHostname(window.location.hostname);
      const studentData: Record<string, unknown> = {
        displayName: payload.displayName,
        role: "student",
        email: payload.email,
        persona,
        timezone: selectedTimezone,
        plan: "free",
        createdAt: new Date().toISOString(),
      };
      if (tenant) studentData.avatar = tenant;
      await setDoc(doc(db, "onioko", auth.currentUser!.uid), studentData);
      try {
        clearUserRoleCache(auth.currentUser!.uid);
      } catch (e) {
        console.warn("role cache clear failed", e);
      }
      useAuthStore.setState({ role: "student" });
      try {
        useAuthStore.setState({ persona, timezone: selectedTimezone });
      } catch {
        // noop if store shape differs in other branches
      }
      navigate("/verify-email", { replace: true });
    } catch (err) {
      console.error("Signup error", err);
    }
    return;
  }

  // Only redirect when the role has been established to avoid showing the wrong page briefly.
  if (!initializing && user?.emailVerified && role != null) {
    const target = role === "admin" ? "/admin-dashboard" : "/student-dashboard";
    return <Navigate to={target} replace />;
  }
  if (!initializing && user && !user.emailVerified)
    return <Navigate to="/verify-email" replace />;

  return (
    <div className="w-full bg-black/70  bg-blend-overlay text-white bg-[url('/admin-dash-bg.png')] bg-cover bg-center bg-no-repeat ">
      <div className="mx-auto size-full border border-white/30 rounded-4xl flex flex-col items-center justify-center">
        <div className="flex items-center max-w-lg pb-2 justify-between w-full">
          <p className="font-semibold tracking-wider font-zendot text-center mb-4 text-xl">
            {t("app.brand")}
          </p>
          <LanguageSwitcher />
        </div>
        <Card className="w-full sm:w-lg bg-transparent border-white/10 backdrop-blur-md">
          <CardHeader className="flex flex-col items-center gap-7">
            <div className="">
              <img src="test-logo.png" alt="" className="h-14" />
            </div>
            <CardTitle className="text-white text-xl font-orbitron font-medium">
              {t("auth.signupPage.title")}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {authError && (
                  <div className="text-sm text-rose-400">
                    {String((authError as Error).message || authError)}
                  </div>
                )}
                <div>
                  <Label
                    htmlFor="displayName"
                    className="text-lg text-white/90"
                  >
                    {t("common.displayName")}
                  </Label>
                  <Input
                    id="displayName"
                    placeholder="Jane Doe"
                    type="text"
                    {...register("displayName")}
                    aria-invalid={errors.displayName ? "true" : "false"}
                    className="mt-1 text-white"
                  />
                  {errors.displayName && (
                    <p className="text-sm text-rose-400 mt-1">
                      {errors.displayName.message}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="email" className="text-lg text-white/90">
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
                  <Label htmlFor="persona" className="text-lg text-white/90">
                    {t("persona.title", "Persona")}
                  </Label>
                  <p className="text-white/70 text-sm">{t("persona.description", "Select your persona")}</p>
                  <div className="mt-1">
                    <PersonaSelect
                      value={persona}
                      onChange={(p) => setPersona(p)}
                      showDescription={false}
                      triggerClassName="mt-1"
                    />
                  </div>
                </div>
                <FormField
                  control={control}
                  name="timezone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white text-lg">
                        {t("auth.timezone", "Your timezone")}
                      </FormLabel>
                      <div className="space-y-2">
                        <Select
                          onValueChange={(value) => {
                            field.onChange(value);
                            setTimezone(value);
                            setTimezoneSearch("");
                          }}
                          onOpenChange={(open) => {
                            if (!open) {
                              setTimezoneSearch("");
                            }
                          }}
                          value={field.value ?? timezone}
                        >
                          <FormControl>
                            <SelectTrigger className="w-full text-white">
                              <SelectValue
                                placeholder={t(
                                  "auth.timezone",
                                  "Change your timezone"
                                )}
                              />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="max-h-96 bg-black text-white">
                            <div className="sticky top-0 z-10 bg-black px-2 py-4 border-b border-white/30">
                              <Input
                                type="text"
                                placeholder={t(
                                  "form.profile.timezone.searchPlaceholder",
                                  "Search for timezone..."
                                )}
                                value={timezoneSearch}
                                onChange={(event) =>
                                  setTimezoneSearch(event.target.value)
                                }
                                autoFocus
                              />
                            </div>
                            <ScrollArea className="max-h-60 overflow-y-auto">
                              {filteredTimezones.length > 0 ? (
                                filteredTimezones.map((tz) => (
                                  <SelectItem key={tz} value={tz}>
                                    {tz}
                                  </SelectItem>
                                ))
                              ) : (
                                <div className="px-3 py-2 text-sm text-muted-foreground">
                                  {t(
                                    "form.profile.timezone.noResults",
                                    "No matches found"
                                  )}
                                </div>
                              )}
                            </ScrollArea>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </div>
                    </FormItem>
                  )}
                />
                <div>
                  <Label htmlFor="password" className="text-lg text-white/90">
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

                <div>
                  <Label
                    htmlFor="confirmPassword"
                    className="text-lg text-white/90"
                  >
                    {t("common.confirmPassword")}
                  </Label>
                  <div className="relative mt-1">
                    <Input
                      id="confirmPassword"
                      placeholder="••••••••"
                      type={showConfirm ? "text" : "password"}
                      {...register("confirmPassword")}
                      aria-invalid={errors.confirmPassword ? "true" : "false"}
                      className="text-white pr-10"
                    />
                    <button
                      type="button"
                      aria-label={
                        showConfirm
                          ? t("common.hidePassword")
                          : t("common.showPassword")
                      }
                      aria-pressed={showConfirm}
                      onClick={() => setShowConfirm((v) => !v)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-white/80 hover:text-white"
                    >
                      {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-sm text-rose-400 mt-1">
                      {errors.confirmPassword.message}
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
                      ? t("auth.creating")
                      : t("auth.signup")}
                  </Button>
                </div>
                <p className="text-sm text-white/80 text-center">
                  {t("auth.signupPage.haveAccount")}{" "}
                  <Link to="/login" className="underline hover:text-white">
                    {t("app.login")}
                  </Link>
                </p>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
