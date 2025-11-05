import { useTranslation } from "react-i18next";

const ValueTwo = () => {
  const { t } = useTranslation();
  const rows = t("landing.valueTwo.table.rows", { returnObjects: true }) as {
    title: string;
    description: string;
  }[];

  return (
    <section
      id="how-it-works"
      className="bg-gradient-to-b from-white to-slate-50 py-20 transition-colors dark:from-slate-950 dark:to-slate-900"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 transition-colors dark:text-white sm:text-4xl">
            {t("landing.valueTwo.title")}
          </h2>
          <p className="mt-4 text-lg text-slate-600 transition-colors dark:text-slate-300">
            {t("landing.valueTwo.subtitle")}
          </p>
        </div>

        <div className="mt-12 mx-auto max-w-5xl">
          <div className="mb-6 text-center">
            <h3 className="text-2xl font-semibold tracking-tight text-slate-900 transition-colors dark:text-white">
              {t("landing.valueTwo.table.heading")}
            </h3>
            <p className="mt-2 text-sm text-slate-500 transition-colors dark:text-slate-400">
              {t("landing.valueTwo.table.subtitle")}
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900">
            <table className="w-full table-auto text-left">
              <thead className="bg-slate-50 text-slate-700 transition-colors dark:bg-slate-900/80 dark:text-slate-200">
                <tr>
                  <th scope="col" className="px-4 py-3 text-sm font-semibold">
                    {t("landing.valueTwo.table.columns.0")}
                  </th>
                  <th scope="col" className="px-4 py-3 text-sm font-semibold">
                    {t("landing.valueTwo.table.columns.1")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 transition-colors dark:divide-slate-800 dark:text-slate-200">
                {rows.map((row) => (
                  <tr key={row.title}>
                    <th
                      scope="row"
                      className="whitespace-nowrap px-4 py-4 text-sm font-semibold text-slate-900 transition-colors dark:text-white"
                    >
                      {row.title}
                    </th>
                    <td className="px-4 py-4 text-sm leading-relaxed transition-colors dark:text-slate-300">
                      {row.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueTwo;
