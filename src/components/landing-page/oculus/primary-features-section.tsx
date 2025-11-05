import { useTranslation } from "react-i18next";

const PrimaryFeaturesSection = () => {
  const { t } = useTranslation();
  const table = t("landing.primaryFeatures.table", {
    returnObjects: true,
  }) as {
    heading: string;
    subtitle: string;
    columns: [string, string];
    rows: { label: string; description: string }[];
  };

  return (
    <section
      id="product"
      className="bg-slate-50 py-20 transition-colors dark:bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 transition-colors dark:text-white sm:text-4xl">
            {t("landing.primaryFeatures.title")}
          </h2>
          <p className="mt-4 text-lg text-slate-600 transition-colors dark:text-slate-300">
            {t("landing.primaryFeatures.subtitle")}
          </p>
        </div>

        <div className="mt-12 mx-auto max-w-5xl">
          <div className="mb-6 text-center">
            <h3 className="text-2xl font-semibold tracking-tight text-slate-900 transition-colors dark:text-white">
              {table.heading}
            </h3>
            <p className="mt-2 text-sm text-slate-500 transition-colors dark:text-slate-400">
              {table.subtitle}
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900">
            <table className="w-full table-auto text-left">
              <thead className="bg-slate-50 text-slate-700 transition-colors dark:bg-slate-900/80 dark:text-slate-200">
                <tr>
                  <th scope="col" className="px-4 py-3 text-sm font-semibold">
                    {table.columns[0]}
                  </th>
                  <th scope="col" className="px-4 py-3 text-sm font-semibold">
                    {table.columns[1]}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700 transition-colors dark:divide-slate-800 dark:text-slate-200">
                {table.rows.map((row) => (
                  <tr key={row.label}>
                    <th
                      scope="row"
                      className="whitespace-nowrap px-4 py-4 text-sm font-semibold text-slate-900 transition-colors dark:text-white"
                    >
                      {row.label}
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

      
        {/* <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {primaryFeatures.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-white">
                <feature.icon className="size-5" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-slate-900">{t(feature.title)}</h3>
              <p className="mt-3 text-base leading-relaxed text-slate-600">{t(feature.description)}</p>
            </div>
          ))}
        </div> */}
      </div>
    </section>
  );
};

export default PrimaryFeaturesSection;
