import { Cpu, Globe, Layers, Shield, Zap } from "lucide-react";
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

  const icons = [Zap, Shield, Cpu, Globe, Layers];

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
            <p className="mt-2 text-lg text-slate-500 transition-colors dark:text-slate-400">
              {table.subtitle}
            </p>
          </div>

          {/* Futuristic Table Container */}
          <div className="rounded-2xl border border-slate-800 bg-[#0A0A0A] shadow-2xl overflow-hidden">
            <div className="flex flex-col">
              {/* Header */}
              <div className="grid grid-cols-1 md:grid-cols-3 border-b border-slate-800 bg-white/5">
                <div className="p-6 border-b md:border-b-0 md:border-r border-slate-800">
                  <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
                    {table.columns[0]}
                  </span>
                </div>
                <div className="p-6 md:col-span-2">
                  <span className="text-xs font-mono uppercase tracking-widest text-indigo-400">
                    {table.columns[1]}
                  </span>
                </div>
              </div>

              {/* Rows */}
              <div className="divide-y divide-slate-800">
                {table.rows.map((row, index) => {
                  const Icon = icons[index % icons.length];
                  return (
                    <div
                      key={row.label}
                      className="grid grid-cols-1 md:grid-cols-3 group transition-colors hover:bg-white/[0.02]"
                    >
                      {/* Column 1: Feature Name */}
                      <div className="p-6 border-b md:border-b-0 md:border-r border-slate-800 flex items-center gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-900 border border-slate-800 text-slate-400 group-hover:text-white group-hover:border-slate-700 transition-colors">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-medium text-white">
                          {row.label}
                        </span>
                      </div>

                      {/* Column 2: Description */}
                      <div className="p-6 md:col-span-2 flex items-center">
                        <p className="text-slate-400 leading-relaxed">
                          {row.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Footer Status Bar */}
              <div className="border-t border-slate-800 bg-black/40 p-4 px-6 flex items-center justify-between text-[10px] sm:text-xs font-mono tracking-wider">
                <span className="text-slate-600">SYSTEM: ONLINE</span>
                <div className="flex items-center gap-2">
                  <span className="text-slate-600">LATENCY: 12ms</span>
                  <span className="text-emerald-500 font-bold">
                    OPERATIONAL
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrimaryFeaturesSection;
