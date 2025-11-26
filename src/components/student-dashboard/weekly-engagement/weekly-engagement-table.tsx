import { InfoTable, type InfoTableColumn } from "@/components/ui/info-table";
import { useStudentWeeklyEngagementDetails } from "@/data/hooks/student-dashboard/useWeeklyEngagement";
import dayjs from "dayjs";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import React from "react";
import { useTranslation } from "react-i18next";

type WeeklyEngagementEntry = {
  date: string;
  sessions: number;
  totalMinutes: number;
  challenges?: string[];
};

type DayRow = {
  label: string;
  date: Date;
  sessions: number;
  totalMinutesText: string;
  challenges: string[];
};

function startOfWeekMonday(d: Date) {
  const date = new Date(d);
  const day = date.getDay(); // 0 Sun, 1 Mon, ...
  const diff = (day + 6) % 7; // 0 for Mon, 6 for Sun
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() - diff);
  return date;
}

function formatRange(a: Date, b: Date) {
  return `${dayjs(a).format("D MMM, YYYY")} - ${dayjs(b).format("D MMM, YYYY")}`;
}

export default function WeeklyEngagementTable() {
  const { t, i18n } = useTranslation();
  const { data, isLoading, isError, isFetching } = useStudentWeeklyEngagementDetails();

  const weekly = React.useMemo<WeeklyEngagementEntry[]>(
    () => (Array.isArray(data) ? (data as WeeklyEngagementEntry[]) : []),
    [data]
  );

  const weeksMap = React.useMemo(() => {
    const map = new Map<string, { start: Date; items: WeeklyEngagementEntry[] }>();
    for (const it of weekly) {
      const date = new Date(`${it.date}T00:00:00`);
      const start = startOfWeekMonday(date);
      const key = dayjs(start).format("YYYY-MM-DD");
      if (!map.has(key)) map.set(key, { start, items: [] });
      map.get(key)!.items.push(it);
    }
    return map;
  }, [weekly]);


  {/*
    [
    {
        "date": "2025-11-10",
        "sessions": 5,
        "totalMinutes": 15.9,
        "challenges": [
            "El usuario a menudo lucha con la falta de claridad en sus explicaciones, utilizando con frecuencia oraciones enrevesadas y repitiendo frases como 'quiero decir' o 'sabes', lo que puede dificultar el seguimiento de sus puntos. También hay casos de energía monótona, lo que indica la necesidad de más variedad vocal para mantener el compromiso.",
            "El orador demostró principalmente una 'Falta de Claridad' al describir un problema técnico complejo relacionado con las marcas de tiempo y la sincronización. Esto hizo que fuera algo difícil seguir la explicación del problema y la solución propuesta.",
            "El orador presenta un desafío para mantener la claridad y la concisión, lo que demuestra la necesidad de una comunicación más estructurada. Esto se manifiesta en oraciones divagantes y una falta de franqueza.",
            "El orador muestra una falta de claridad alR expresar ideas complejas, a menudo perdiendo el enfoque en un solo punto. También hay una debilidad en estructurar los argumentos en una narrativa cohesiva, lo que dificulta que la audiencia siga el flujo de pensamiento.",
            "El orador demuestra una falta de claridad en su comunicación, a menudo elaborando una idea sin una declaración directa y concisa. Esto dificulta que la audiencia siga el punto principal."
        ]
    },
    {
        "date": "2025-11-09",
        "sessions": 5,
        "totalMinutes": 8.8,
        "challenges": [
            "No se identificaron desafíos de oratoria específicos en los mensajes del usuario.",
            "La transcripción del usuario no presenta ningún desafío de oratoria. El contenido es instructivo y se centra en explicar la funcionalidad de un sistema.",
            "No se identificaron desafíos específicos en la transcripción proporcionada.",
            "El orador demostró falta de claridad al explicar el propósito central de la tecnología, a menudo perdiendo el hilo principal. También hubo una desconexión emocional, enfatizando la alineación de la comunicación verbal y no verbal para una expresión genuina.",
            "No se identificaron desafíos específicos en la transcripción proporcionada."
        ]
    },
    {
        "date": "2025-11-08",
        "sessions": 10,
        "totalMinutes": 36.4,
        "challenges": [
            "No se identificaron desafíos de oratoria específicos en la transcripción del usuario.",
            "No se identificaron desafíos de comunicación significativos en las declaraciones cortas y no declarativas del usuario.",
            "No se identificaron desafíos específicos en los mensajes de usuario proporcionados, ya que el contenido era demasiado breve y carecía de habla sustantiva.",
            "No se identificaron desafíos específicos en la transcripción proporcionada.",
            "El usuario no presentó ningún desafío de comunicación discernible basado en la lista de referencia proporcionada o el análisis general. El enfoque fue en la elaboración y explicación.",
            "No se identificaron desafíos específicos en la transcripción proporcionada.",
            "El usuario muestra falta de claridad al discutir la integración de avatares en la educación, especialmente en cuanto a la audiencia adecuada y la financiación. También hay indicadores de baja confianza al considerar si debe presentar la idea él mismo o si otra persona o un avatar debería explicarla.",
            "El principal desafío identificado es la 'Falta de Claridad' al expresar ciertas ideas, particularmente al discutir la ejecución técnica o características específicas del producto. El usuario utiliza expletivos y frases algo inconexas, lo que puede oscurecer el mensaje central.",
            "El orador a menudo lucha con la 'Falta de Claridad' en su comunicación, incluyendo frases repetitivas y explicaciones vagas. Además, hay instancias de 'Energía Monótona' que podrían llevar a la desconexión de la audiencia.",
            "El orador presenta principalmente una 'Falta de Claridad', especialmente al explicar el concepto central de 'Silent Occulus' y su aplicación universal. Esto podría llevar a la confusión de la audiencia con respecto a la propuesta de valor única del producto."
        ]
    },
    {
        "date": "2025-11-07",
        "sessions": 4,
        "totalMinutes": 13.7,
        "challenges": [
            "No se identificaron desafíos específicos en la transcripción proporcionada.",
            "El usuario muestra falta de claridad en su comunicación, a menudo saltando entre ideas sin transiciones claras. También hay indicios de energía monótona, a pesar del entusiasmo por el proyecto, y algunos indicadores de baja confianza al discutir cómo su expresividad podría ser percibida negativamente. El usuario parece tener dificultades para transmitir el vasto potencial de su proyecto de una manera clara y convincente, en parte debido al exceso de entusiasmo que lleva a una entrega menos enfocada.",
            "El orador lucha con la falta de claridad, repitiendo frases y reformulando ideas. También hay momentos de energía monótona e indicadores de baja confianza, como preguntar '¿Me escuchan?' después de una declaración.",
            "El orador mostró cierta falta de claridad en sus explicaciones e indicadores de baja confianza en su presentación, especialmente al intentar transmitir el impacto emocional de su producto."
        ]
    }
]
    */}
  const sortedWeeks = React.useMemo(() => {
    const arr = Array.from(weeksMap.values());
    return arr.sort((a, b) => b.start.getTime() - a.start.getTime()); // newest first
  }, [weeksMap]);

  const [page, setPage] = React.useState(0);
  React.useEffect(() => {
    if (page >= sortedWeeks.length) setPage(0);
  }, [sortedWeeks.length, page]);

  const active = sortedWeeks[page];
  const days: DayRow[] = React.useMemo(() => {
    if (!active) return [];
    const start = new Date(active.start);
    const formatter = new Intl.DateTimeFormat(i18n.language || undefined, {
      weekday: "long",
    });
    const rows: DayRow[] = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      const label = formatter.format(d);
      const matches = active.items.filter((it) => it.date === dayjs(d).format("YYYY-MM-DD"));
      const aggregate = matches.reduce(
        (acc, item) => {
          acc.sessions += item.sessions || 0;
          acc.totalMinutes += item.totalMinutes || 0;
          if (Array.isArray(item.challenges)) {
            for (const challenge of item.challenges) {
              if (typeof challenge === "string" && challenge.trim().length > 0) {
                acc.challenges.add(challenge.trim());
              }
            }
          }
          return acc;
        },
        { sessions: 0, totalMinutes: 0, challenges: new Set<string>() }
      );

      const totalMinutesText = aggregate.sessions
        ? `${aggregate.totalMinutes} ${t("student.minutes", "minutes")}`
        : "-";

      rows.push({
        label,
        date: d,
        sessions: aggregate.sessions,
        totalMinutesText,
        challenges: Array.from(aggregate.challenges),
      });
    }
    return rows;
  }, [active, i18n.language, t]);

  const totalWeeks = sortedWeeks.length || 1;
  const weekIndexHuman = Math.min(page + 1, totalWeeks);
  const rangeText = active
    ? formatRange(active.start, new Date(new Date(active.start).setDate(active.start.getDate() + 6)))
    : "";

  const columns = React.useMemo<InfoTableColumn<DayRow>[]>(
    () => [
      {
        header: t("admin.weeklyEngagement.table.day", "Day"),
        accessor: "label",
        className: "bg-white/5 ",
        cellClassName: "bg-black/20 capitalize",
      },
      {
        header: t("admin.weeklyEngagement.table.session", "Session"),
        accessor: "sessions",
        className: "bg-white/5",
        cellClassName: "bg-black/20",
      },
      {
        header: t("admin.weeklyEngagement.table.totalDuration", "Total Minutes"),
        accessor: "totalMinutesText",
        className: "bg-white/5",
        cellClassName: "bg-black/20",
      },
      {
        header: t("admin.weeklyEngagement.table.summary", "Summary"),
        accessor: "challenges",
        className: "bg-white/5",
        cellClassName: "bg-black/20 max-w-48",
        render: (_v, row) => (row.challenges && row.challenges.length ? row.challenges.join(", ") : "-"),
      },
    ],
    [t]
  );

  return (
    <div className="w-full rounded-3xl border border-white/20 bg-white/5 backdrop-blur-xl text-white p-4 md:p-6">
      <div className="text-xl md:text-2xl font-orbitron mb-4">{t("admin.weeklyEngagement.title", "Weekly Engagement")}</div>

      {isError ? (
        <div className="p-4 text-center text-red-300">{t("student.couldNotLoad", "Couldn't get data")}</div>
      ) : isLoading || isFetching ? (
        <div className="p-6 text-center text-white/70">{t("common.loading", "Loading…")}</div>
      ) : !active ? (
        <div className="p-4 text-center text-white/60">{t("student.noDataFound", "No data found")}</div>
      ) : (
        <div>
          <InfoTable<DayRow>
            columns={columns}
            data={days}
            className="bg-white/5"
            rowKey={(row) => dayjs(row.date).format("YYYY-MM-DD")}
          />
          <div className="flex items-center justify-between mt-4 text-white/80">
            <div>{rangeText}</div>
            <div className="flex items-center gap-2">
              <span className="mr-2">{t("student.weekOf", "Week")} {weekIndexHuman} {t("student.of", "of")} {totalWeeks}</span>
              <div className="flex items-center gap-2">
                <button
                  className="p-2 rounded-md bg-white/10 hover:bg-white/20"
                  onClick={() => setPage(0)}
                  disabled={page === 0}
                  aria-label={t("common.first", "First")}
                >
                  <ChevronsLeft className="w-4 h-4" />
                </button>
                <button
                  className="p-2 rounded-md bg-white/10 hover:bg-white/20"
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  disabled={page === 0}
                  aria-label={t("common.prev", "Previous")}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  className="p-2 rounded-md bg-white/10 hover:bg-white/20"
                  onClick={() => setPage((p) => Math.min(totalWeeks - 1, p + 1))}
                  disabled={page >= totalWeeks - 1}
                  aria-label={t("common.next", "Next")}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  className="p-2 rounded-md bg-white/10 hover:bg-white/20"
                  onClick={() => setPage(totalWeeks - 1)}
                  disabled={page >= totalWeeks - 1}
                  aria-label={t("common.last", "Last")}
                >
                  <ChevronsRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
