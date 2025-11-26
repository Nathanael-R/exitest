import { Mail, TriangleAlert } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "./ui/card";
import LanguageSwitcher from "./language-switcher";

function Deactivated() {
  const { t } = useTranslation();
  return (
    <div className="w-full bg-black/70  bg-blend-overlay text-white bg-[url('/admin-dash-bg.png')] bg-cover bg-center bg-no-repeat ">
      <div className="mx-auto size-full border border-white/30 rounded-4xl flex flex-col items-center justify-center">
        <LanguageSwitcher />
        <p className="font-semibold mt-6 tracking-wider font-zendot text-center mb-4 text-xl">
          {t("app.brand")}
        </p>
        <Card className="md:w-lg bg-transparent border-white/10 backdrop-blur-md">
          <CardHeader className="flex flex-col items-center gap-7">
            <div className="border p-2 rounded-full">
              <TriangleAlert className="text-white" />
            </div>
            <CardTitle className="text-white text-xl font-orbitron font-medium">
              {t("student.deactivated.title", "Account Deactivated")}
            </CardTitle>
            <CardDescription>
              {t("student.deactivated.subtitle", "This action was taken by your academy administrator")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-white mb-4">{t("student.deactivated.list.title", "What you can do:")}</p>
            <ul className="list-disc list-inside space-y-2 mt-2 text-sm text-white/90">
              <li>{t("student.deactivated.list.contact", "Contact your academy administrator for more information")}</li>
              <li>
                {t("student.deactivated.list.appeal", "If you believe this is a mistake, you can appeal to your academy administrator")}
              </li>
            </ul>
          </CardContent>
          <CardFooter className="flex-col">
            <Button
              className="bg-white text-black w-full hover:text-white hover:bg-white/50 rounded-full font-semibold"
              onClick={() =>
                (window.location.href =
                  "mailto:admin@extendedkastelacademy.com")
              }
            >
              <Mail />
              {t("student.deactivated.button", "Contact Support")}
            </Button>
            <Link
              to="/login"
              className="text-sm text-white/80 mt-4 hover:underline"
            >
              {t("student.deactivated.login", "Go to Login")}
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

export default Deactivated;
