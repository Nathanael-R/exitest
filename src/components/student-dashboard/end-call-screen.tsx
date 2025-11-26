import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import RatingInput from "@/components/form/rating-input";
import { useAuthStore } from "@/lib/authStore";
import { auth, db } from "@/lib/firebase";
import { zodResolver } from "@hookform/resolvers/zod";
import { doc, setDoc } from "firebase/firestore";
import { ChevronLeft, Loader, User } from "lucide-react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { z } from "zod";
import AccountDialog from "../account-dialog";
import LanguageSwitcher from "../language-switcher";
import { Card, CardContent, CardHeader } from "../ui/card";

const FormSchema = z.object({
  rating: z.number().min(1).max(5),
  review: z
    .string()
    .min(10, {
      message: "Review must be at least 10 characters.",
    })
    .max(500, {
      message: "Review must not be longer than 500 characters.",
    }),
});

export default function EndCallScreen() {
  const { t } = useTranslation();
  const signOut = useAuthStore((s) => s.signOut);
  const user = useAuthStore((s) => s.user);
  const signUserOut = async () => {
    await signOut();
    navigate("/login");
  };
  const navigate = useNavigate();
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: { rating: 5, review: "" },
  });
  async function onSubmit(data: z.infer<typeof FormSchema>) {
    try {
      const studentData: Record<string, unknown> = {
        displayName: user?.displayName,
        review: data.review,
        rating: data.rating,
        email: user?.email,
        createdAt: new Date().toISOString(),
      };
      await setDoc(doc(db, "reviews", auth.currentUser!.uid), studentData);
      toast(t("admin.reviewSubmittedTitle"), {
        description: t("admin.reviewSubmittedDesc"),
        position: "top-center",
        duration: 2000,
      });
      setTimeout(() => {
        navigate("/student-dashboard");
      }, 1000);
    } catch (err) {
      console.error("Signup error", err);
    }
    return;
  }
  return (
    <div className="w-full bg-black/70  bg-blend-overlay text-white bg-[url('/admin-dash-bg.png')] bg-cover bg-center bg-no-repeat">
      <div className="mx-auto size-full max-w-8xl border border-white/30 rounded-4xl px-4 py-6 sm:px-6 lg:px-8 space-y-5 flex flex-col">
        <div className="">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-lg font-semibold tracking-wider font-orbitron">
              {t("app.brand")}
            </div>
            <div className="flex gap-3 flex-wrap">
              <LanguageSwitcher />
              <AccountDialog
                onLogout={signUserOut}
                trigger={
                  <Button
                    variant="outline"
                    className="bg-white/5 border-white/20 text-white rounded-full p-2"
                  >
                    <User />
                  </Button>
                }
              />
            </div>
          </div>

          <Button
            variant="outline"
            className="bg-transparent border-white/20 mt-5 text-white"
            onClick={() => navigate("/student-dashboard")}
          >
            <ChevronLeft />
            {t("student.endCall.backToDashboard")}
          </Button>
        </div>

        <Card className="max-w-full bg-white/5 text-white border-white/20 flex-grow backdrop-blur-xl w-full justify-center ">
          <CardHeader className="w-full text-center">
            <h2 className="text-2xl text-center font-orbitron text-white/90">
              {t("student.endCall.title")}
            </h2>
            <p className="font-orbitron text-white/70 text-center">
              {t("student.endCall.subtitle")}
            </p>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                  className="w-full max-w-xl space-y-6"
              >
                <FormField
                  control={form.control}
                  name="rating"
                  render={({ field }) => (
                    <FormItem className="flex justify-center">
                      <FormControl>
                        <RatingInput value={field.value} onChange={(v) => field.onChange(v)} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="review"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Textarea
                          placeholder={t("student.endCall.placeholder")}
                          className="resize-none min-h-32 w-full"
                          {...field}
                          maxLength={500}
                        />
                      </FormControl>
                      <FormDescription>
                        {t("student.endCall.maxChars")} {" "}
                        {form.getValues("review")?.length}/500
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  className="w-full bg-white/80 text-black font-semibold hover:bg-white/50"
                  disabled={form.formState.isSubmitting}
                >
                  {form.formState.isSubmitting && (
                    <Loader className="animate-spin" />
                  )}
                  {t("student.endCall.submit")}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
