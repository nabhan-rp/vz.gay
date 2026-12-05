import { ArrowUpRight, GraduationCap, Info } from 'lucide-react';
import { UI_COPY, type Language } from '../data/i18n';
import {
  VZ_EDU_MODULES,
  VZ_SERVICES,
  eduModuleToService,
  type VzEduModuleGroupId,
  type VzService,
} from '../data/services';
import { ServiceIcon } from './ServiceIcon';

interface VzEduSectionProps {
  lang: Language;
  searchQuery: string;
  onSelectService: (service: VzService) => void;
}

const MODULE_GROUP_ORDER: VzEduModuleGroupId[] = ['lms_academic', 'learning_hub'];

export function VzEduSection({
  lang,
  searchQuery,
  onSelectService,
}: VzEduSectionProps) {
  const t = UI_COPY[lang].vzEdu;
  const dirCopy = UI_COPY[lang].directory;
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const vzEduService = VZ_SERVICES.find((svc) => svc.id === 'edu');
  const wiyataxService = VZ_SERVICES.find((svc) => svc.id === 'wiyataxlms');

  const spotlightMatches =
    !normalizedQuery ||
    [
      'vz edu',
      'edu.vz.gay',
      'lms.vz.gay',
      'wiyataxlms',
      'wiyatax',
      'wiyataxlms.code.vz.gay',
      'wiyataxlms.orgz.top',
      t.spotlightHeading,
      t.spotlightSubtitle,
      t.spotlightSaasDesc,
      t.spotlightLiveDesc,
      ...t.spotlightCapabilities,
    ]
      .join(' ')
      .toLowerCase()
      .includes(normalizedQuery);

  const matchingModules = VZ_EDU_MODULES.filter((mod) => {
    if (!normalizedQuery) return true;
    const haystack = [
      mod.domain,
      mod.livePreviewDomain ?? '',
      mod.livePreviewAltDomain ?? '',
      mod.name[lang],
      mod.reference[lang],
      mod.description[lang],
      mod.scopeNote[lang],
      'vz edu',
      'edu.vz.gay',
      'lms.vz.gay',
      'wiyatax',
      'coming soon',
      'segera hadir',
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  const connectedEduServices = VZ_SERVICES.filter(
    (svc) =>
      svc.id !== 'edu' &&
      svc.id !== 'wiyataxlms' &&
      (svc.category === 'education' || Boolean(svc.secondaryCategories?.includes('education')))
  ).filter((svc) => {
    if (!normalizedQuery) return true;
    const haystack = [
      svc.primaryDomain,
      ...(svc.altDomains ?? []),
      svc.name[lang],
      svc.shortType[lang],
      svc.description[lang],
      'vz edu',
      'edu.vz.gay',
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  const hasAnyMatch =
    spotlightMatches || matchingModules.length > 0 || connectedEduServices.length > 0;

  return (
    <section
      id="vz-edu"
      className="border-t border-slate-200 dark:border-[#232732] bg-[#FAFAFA] dark:bg-[#0B0D11]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="max-w-3xl">
            <p className="font-mono text-xs text-violet-700 dark:text-violet-400">
              {t.kicker}
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              {t.sectionTitle}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {t.sectionSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href="https://wiyataxlms.code.vz.gay"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.openLiveWiyatax}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            {vzEduService && (
              <button
                type="button"
                onClick={() => onSelectService(vzEduService)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-[#13161C] border border-slate-200 dark:border-[#232732] hover:border-blue-500/60 dark:hover:border-blue-400/60 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Info className="w-3.5 h-3.5" />
                <span>{t.inspectBlueprint}</span>
              </button>
            )}
          </div>
        </div>

        {/* Architectural Summary Strip (Single Elevation) */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {t.summaryStrip.map((item) => (
            <div
              key={item.label}
              className="p-4 rounded-xl bg-white dark:bg-[#13161C] border border-slate-200 dark:border-[#232732]"
            >
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {item.label}
              </div>
              <div className="mt-1 font-mono text-xs sm:text-sm text-slate-900 dark:text-white">
                {item.value}
              </div>
            </div>
          ))}
        </div>

        {!hasAnyMatch ? (
          <div className="mt-8 p-6 rounded-xl border border-slate-200 dark:border-[#232732] bg-white dark:bg-[#13161C] text-sm text-slate-500 dark:text-slate-400">
            {t.noMatch}
          </div>
        ) : (
          <div className="mt-8 space-y-10">
            {/* Flagship WiyataxLMS Inside VZ Edu Spotlight (Single Elevation + Internal Hairline Dividers) */}
            {spotlightMatches && (
              <div className="rounded-xl bg-white dark:bg-[#13161C] border border-slate-200 dark:border-[#232732] overflow-hidden">
                {/* Spotlight Top Header */}
                <div className="p-6 sm:p-7 border-b border-slate-200/80 dark:border-[#232732] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex items-start gap-4 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-medium text-violet-700 dark:text-violet-400">
                          {dirCopy.statusLabels.coming_soon}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-slate-700 dark:text-slate-200">
                          lms.vz.gay
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-emerald-700 dark:text-emerald-400">
                          {dirCopy.statusLabels.live}: wiyataxlms.code.vz.gay
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
                        {t.spotlightHeading}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                        {t.spotlightSubtitle}
                      </p>
                    </div>
                  </div>

                  {wiyataxService && (
                    <button
                      type="button"
                      onClick={() => onSelectService(wiyataxService)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 hover:bg-slate-200 dark:bg-[#1B202C] dark:hover:bg-[#242A3A] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start lg:self-center"
                    >
                      <Info className="w-3.5 h-3.5" />
                      <span>{t.spotlightInspect}</span>
                    </button>
                  )}
                </div>

                {/* Split Row: Managed SaaS Blueprint vs Live Preview */}
                <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-200/80 dark:divide-[#232732]">
                  {/* Left: Planned Managed SaaS (lms.vz.gay) */}
                  <div className="p-6 sm:p-7 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold text-violet-700 dark:text-violet-400">
                        {t.spotlightSaasLabel}
                      </p>
                      <p className="mt-1 font-mono text-base font-semibold text-slate-900 dark:text-white">
                        {t.spotlightSaasDomain}
                      </p>
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {t.spotlightSaasDesc}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 dark:border-[#1E232D]">
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {t.spotlightCapabilitiesLabel}
                      </p>
                      <ul className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                        {t.spotlightCapabilities.map((cap) => (
                          <li key={cap} className="flex items-baseline gap-2">
                            <span
                              aria-hidden="true"
                              className="text-slate-400 dark:text-slate-500 font-mono text-xs"
                            >
                              ·
                            </span>
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right: Live Preview & Self-Hosted Demo */}
                  <div className="p-6 sm:p-7 flex flex-col justify-between bg-slate-50/50 dark:bg-[#0F1218]/60">
                    <div>
                      <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                        {t.spotlightLiveLabel}
                      </p>
                      <p className="mt-1 font-mono text-base font-semibold text-blue-600 dark:text-blue-400">
                        {t.spotlightLiveDomain}
                      </p>
                      <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                        {t.spotlightMirrorLabel} {t.spotlightMirrorDomain}
                      </p>
                      <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {t.spotlightLiveDesc}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-200/70 dark:border-[#1E232D] flex flex-wrap items-center gap-2.5">
                      <a
                        href="https://wiyataxlms.code.vz.gay"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>{t.spotlightLaunchPrimary}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                      <a
                        href="https://wiyataxlms.orgz.top"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-mono font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-[#13161C] border border-slate-200 dark:border-[#232732] hover:border-blue-500/60 dark:hover:border-blue-400/60 rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>{t.spotlightLaunchMirror}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Planned VZ Edu Modules */}
            {MODULE_GROUP_ORDER.map((groupId) => {
              const items = matchingModules.filter((mod) => mod.group === groupId);
              if (items.length === 0) return null;

              return (
                <div key={groupId}>
                  <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-slate-200/80 dark:border-[#232732]">
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                      {t.plannedGroups[groupId]}
                    </h3>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {items.length}
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {items.map((mod) => (
                      <div
                        key={mod.id}
                        className="group p-5 rounded-xl bg-white dark:bg-[#13161C] border border-slate-200 dark:border-[#232732] hover:border-slate-300 dark:hover:border-[#343B4C] transition-colors duration-150 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-[#1C202B] text-slate-700 dark:text-slate-200 flex items-center justify-center shrink-0">
                              <ServiceIcon name={mod.iconName} className="w-4 h-4" />
                            </div>
                            <span className="font-medium text-xs text-violet-700 dark:text-violet-400 whitespace-nowrap shrink-0">
                              {dirCopy.statusLabels[mod.status]}
                            </span>
                          </div>

                          <div className="mt-3.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                            <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                              {mod.name[lang]}
                            </h4>
                            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                              {mod.domain}
                            </span>
                          </div>

                          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            {mod.reference[lang]}
                          </p>

                          <p className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {mod.description[lang]}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-[#1E232D] flex items-center justify-between gap-3 text-xs">
                          {mod.livePreviewDomain ? (
                            <a
                              href={`https://${mod.livePreviewDomain}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
                            >
                              <span>{t.openPreview}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          ) : (
                            <span className="font-mono text-slate-400 dark:text-slate-500 truncate">
                              {mod.domain}
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() => onSelectService(eduModuleToService(mod))}
                            className="inline-flex items-center gap-1 font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                          >
                            <Info className="w-3.5 h-3.5" />
                            <span>{t.inspectModule}</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

            {/* Connected Education Ecosystem Services */}
            {connectedEduServices.length > 0 && (
              <div>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-slate-200/80 dark:border-[#232732]">
                  <div>
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                      {t.connectedTitle}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                      {t.connectedSubtitle}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                    {connectedEduServices.length}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {connectedEduServices.map((svc) => {
                    const isLive = svc.status === 'live';
                    const targetHref = svc.launchUrl || `https://${svc.primaryDomain}`;
                    return (
                      <div
                        key={svc.id}
                        className="group p-5 rounded-xl bg-white dark:bg-[#13161C] border border-slate-200 dark:border-[#232732] hover:border-blue-500/60 dark:hover:border-blue-400/60 transition-colors duration-150 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <div
                              className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                                isLive
                                  ? 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400'
                                  : 'bg-slate-100 dark:bg-[#1C202B] text-slate-700 dark:text-slate-200'
                              }`}
                            >
                              <ServiceIcon name={svc.iconName} className="w-4 h-4" />
                            </div>
                            <span
                              className={`text-xs font-medium whitespace-nowrap shrink-0 ${
                                isLive
                                  ? 'text-emerald-700 dark:text-emerald-400'
                                  : svc.status === 'coming_soon'
                                    ? 'text-violet-700 dark:text-violet-400'
                                    : 'text-amber-700 dark:text-amber-400'
                              }`}
                            >
                              {dirCopy.statusLabels[svc.status]}
                            </span>
                          </div>

                          <h4 className="mt-3.5 font-display text-base font-semibold text-slate-900 dark:text-white">
                            {svc.name[lang]}
                          </h4>
                          <p className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                            {svc.primaryDomain}
                            {svc.altDomains && svc.altDomains.length > 0
                              ? ` · ${svc.altDomains.join(' · ')}`
                              : ''}
                          </p>
                          <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {svc.description[lang]}
                          </p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-[#1E232D] flex items-center justify-between gap-3 text-xs">
                          {isLive ? (
                            <a
                              href={targetHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
                            >
                              <span>{t.openService}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          ) : (
                            <span className="text-slate-400 dark:text-slate-500 truncate">
                              {svc.shortType[lang]}
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() => onSelectService(svc)}
                            className="inline-flex items-center gap-1 font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                          >
                            <Info className="w-3.5 h-3.5" />
                            <span>{t.inspectModule}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
