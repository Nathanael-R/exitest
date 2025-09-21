import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const storageKey = "app.lang";
const saved = typeof window !== "undefined" ? localStorage.getItem(storageKey) : null;
const fallbackLng = "en";

export const resources = {
  en: {
    translation: {
      app: { brand: "EXIDEUS", login: "Login", signup: "Sign Up", signout: "Sign out" },
      landing: { exportData: "Export Data" },
      header: { welcome: "WELCOME {{name}}", ahi: "Academy Health Index: {{val}}%" },
      admin: {
        testAvatar: "Test Avatar",
        viewSessions: "View Sessions",
        viewStudents: "View Students",
        totalStudents: "Total Students",
        studentsFound_one: "{{count}} Student found",
        studentsFound_other: "{{count}} Students found",
      },
      student: { testAvatar: "Test Avatar" },
      auth: { creating: "Creating account...", signup: "Sign up", starting: "Starting…" },
      call: {
        meetingFailed: "Meeting Failed to Load",
        goHome: "Go Home",
        retry: "Retry",
        ended: "Conversation Ended",
        goXTM: "Go to Extended Truth Matrix",
      },
    },
  },
  es: {
    translation: {
      app: { brand: "EXIDEUS", login: "Iniciar sesión", signup: "Registrarse", signout: "Cerrar sesión" },
      landing: { exportData: "Exportar datos" },
      header: { welcome: "BIENVENIDO {{name}}", ahi: "Índice de salud de la academia: {{val}}%" },
      admin: {
        testAvatar: "Probar Avatar",
        viewSessions: "Ver sesiones",
        viewStudents: "Ver estudiantes",
        totalStudents: "Estudiantes totales",
        studentsFound_one: "{{count}} estudiante encontrado",
        studentsFound_other: "{{count}} estudiantes encontrados",
      },
      student: { testAvatar: "Probar Avatar" },
      auth: { creating: "Creando cuenta...", signup: "Registrarse", starting: "Iniciando…" },
      call: {
        meetingFailed: "Error al cargar la reunión",
        goHome: "Ir al inicio",
        retry: "Reintentar",
        ended: "Conversación terminada",
        goXTM: "Ir a Matriz de Verdad Extendida",
      },
    },
  },
} as const;

export function setupI18n() {
  if (!i18n.isInitialized) {
    i18n
      .use(initReactI18next)
      .init({
        resources,
        lng: saved || fallbackLng,
        fallbackLng,
        interpolation: { escapeValue: false },
      });
  }
  return i18n;
}

export function setLanguage(lng: string) {
  i18n.changeLanguage(lng);
  try { localStorage.setItem(storageKey, lng); } catch {}
}

export default i18n;
