import { useAuthStore } from "@/lib/authStore";
import { Key } from "lucide-react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./language-switcher";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader } from "./ui/card";

export default function RedirectPage() {
  const { t } = useTranslation();
  const signOut = useAuthStore((s) => s.signOut);
  const redirectToAdminDashboard = async () => {
    await signOut();
    window.location.href = "https://admin.extended-kastel-academy.com/login";
  };
  return (
    <div className="w-full bg-black/70  bg-blend-overlay text-white bg-[url('/admin-dash-bg.png')] bg-cover bg-center bg-no-repeat ">
      <div className="mx-auto size-full border border-white/30 rounded-4xl flex flex-col items-center justify-center">
        <LanguageSwitcher />
        <p className="font-semibold mt-4 tracking-wider font-zendot text-center mb-4 text-xl">
          {t("app.brand")}
        </p>
        <Card className="md:w-lg bg-transparent border-white/10 backdrop-blur-md">
          <CardHeader className="flex flex-col items-center gap-7">
            <div className="border p-2 rounded-full">
              <Key className="text-white" />
            </div>
          </CardHeader>
          <CardContent className="text-white flex flex-col gap-3 justify-center">
            <p className="text-center text-xl font-orbitron">
              {t("auth.redirect.admin")}
            </p>
            <Button
              className="bg-white text-black px-4 py-2 rounded-md font-semibold font-orbitron hover:text-white hover:border"
              onClick={redirectToAdminDashboard}
            >
              {t("auth.redirect.adminButton")}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
