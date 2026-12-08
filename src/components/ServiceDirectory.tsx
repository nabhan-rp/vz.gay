import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Info, Plus, ShieldAlert } from 'lucide-react';
import { UI_COPY, type Language } from '../data/i18n';
import type { ServiceCategory, VzService } from '../data/services';
import { ServiceIcon } from './ServiceIcon';

export type DirectoryFilter = 'all' | 'live' | 'upcoming' | ServiceCategory;

interface ServiceDirectoryProps {
  lang: Language;
  services: VzService[];
  filter: DirectoryFilter;
  onFilterChange: (filter: DirectoryFilter) => void;
  searchQuery: string;
  onSelectService: (service: VzService) => void;
}

const DIRECTORY_PAGINATION_COPY = {
  id: {
    showing: 'Menampilkan',
    of: 'dari',
    items: 'layanan',
    page: 'Halaman',
    perPage: 'Per halaman:',
    all: 'All',
    prev: 'Sebelumnya',
    next: 'Berikutnya',
  },
  en: {
    showing: 'Showing',
    of: 'of',
    items: 'services',
    page: 'Page',
    perPage: 'Per page:',
    all: 'All',
    prev: 'Prev',
    next: 'Next',
  },
} as const;

export function ServiceDirectory({
  lang,
  services,
  filter,
  onFilterChange,
  searchQuery,
  onSelectService,
}: ServiceDirectoryProps) {
  const t = UI_COPY[lang].directory;
  const p = DIRECTORY_PAGINATION_COPY[lang];

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState<9 | 12 | 18 | 'all'>(9);

  const filterTabs: { id: DirectoryFilter; label: string }[] = [
    { id: 'all', label: t.tabs.all },
    { id: 'live', label: t.tabs.live },
    { id: 'upcoming', label: t.tabs.upcoming },
    { id: 'productivity', label: t.tabs.productivity },
    { id: 'web_business', label: t.tabs.web_business },
    { id: 'developer_cloud', label: t.tabs.developer_cloud },
    { id: 'media_content', label: t.tabs.media_content },
    { id: 'education', label: t.tabs.education },
    { id: 'system_community', label: t.tabs.system_community },
  ];

  const normalizedQuery = searchQuery.trim().toLowerCase();

  useEffect(() => {
    setCurrentPage(1);
  }, [filter, normalizedQuery]);

  const filteredServices = services.filter((svc) => {
    const matchesCategory =
      filter === 'all'
        ? true
        : filter === 'live'
          ? svc.status === 'live' || (svc.liveChildren && svc.liveChildren.length > 0)
          : filter === 'upcoming'
            ? svc.status === 'coming_soon' || svc.status === 'development'
            : svc.category === filter || Boolean(svc.secondaryCategories?.includes(filter));

    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const haystack = [
      svc.primaryDomain,
      ...(svc.altDomains ?? []),
      svc.name[lang],
      svc.shortType[lang],
      svc.description[lang],
      ...(svc.clientDomainPatterns ?? []),
      ...(svc.liveChildren?.map((c) => `${c.name} ${c.domain} ${c.altDomain ?? ''}`) ?? []),
      ...(svc.highlights?.map((h) => `${h.label[lang]} ${h.value[lang]}`) ?? []),
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  const totalCount = filteredServices.length;
  const effectivePageSize = pageSize === 'all' ? Math.max(1, totalCount) : pageSize;
  const totalPages = pageSize === 'all' ? 1 : Math.max(1, Math.ceil(totalCount / effectivePageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = pageSize === 'all' ? 0 : (safePage - 1) * effectivePageSize;
  const paginatedServices =
    pageSize === 'all'
      ? filteredServices
      : filteredServices.slice(startIndex, startIndex + effectivePageSize);
  const rangeStart = totalCount === 0 ? 0 : startIndex + 1;
  const rangeEnd = pageSize === 'all' ? totalCount : Math.min(totalCount, startIndex + effectivePageSize);

  return (
    <section id="services" className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-14">
      <div className="flex flex-col gap-5 pb-6 sm:pb-8 border-b border-slate-200 dark:border-[#232732]">
        <div className="w-full max-w-3xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
            {t.sectionTitle}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {t.sectionSubtitle}
          </p>
          {(filter === 'all' || filter === 'media_content') && (
            <p className="mt-2 font-mono text-xs text-amber-700 dark:text-amber-400">
              {t.adultGateHint}
            </p>
          )}
        </div>

        {/* Mobile Category Select Dropdown */}
        <div className="sm:hidden w-full">
          <label htmlFor="mobile-category-select" className="sr-only">
            {t.sectionTitle}
          </label>
          <select
            id="mobile-category-select"
            value={filter}
            onChange={(e) => onFilterChange(e.target.value as DirectoryFilter)}
            className="w-full px-3.5 py-2.5 text-sm font-medium rounded-xl bg-white dark:bg-[#151922] border border-slate-300 dark:border-[#282E3D] text-slate-900 dark:text-white focus:outline-none focus:border-blue-600"
          >
            {filterTabs.map((tab) => (
              <option key={tab.id} value={tab.id}>
                {tab.label}
              </option>
            ))}
          </select>
        </div>

        {/* Tablet & Desktop Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label={t.sectionTitle}
          className="hidden sm:flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#151922] border border-slate-200/80 dark:border-[#232732] self-start lg:self-auto"
        >
          {filterTabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onFilterChange(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-[#232938] text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty Search Result State */}
      {filteredServices.length === 0 ? (
        <div className="mt-8 p-10 rounded-xl border border-slate-200 dark:border-[#232732] bg-white dark:bg-[#13161C] text-center">
          <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            {t.emptyFilterTitle}
          </h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
            {t.emptyFilterDesc}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`https://search.vz.gay/search?q=${encodeURIComponent(searchQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.searchWebFallback}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      ) : (
        <>
          {/* Top Count & Per-Page Bar */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
              {p.showing} {rangeStart}–{rangeEnd} {p.of} {totalCount} {p.items} · {p.page}{' '}
              {safePage} / {totalPages}
            </p>

            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#151922] border border-slate-200/80 dark:border-[#232732] text-xs">
              <span className="px-2 text-slate-500 dark:text-slate-400">{p.perPage}</span>
              {([9, 12, 18, 'all'] as const).map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => {
                    setPageSize(size);
                    setCurrentPage(1);
                  }}
                  className={`px-2 py-1 font-mono font-medium rounded-md transition-colors cursor-pointer ${
                    pageSize === size
                      ? 'bg-white dark:bg-[#232938] text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {size === 'all' ? p.all : size}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {paginatedServices.map((service) => {
              const isLive = service.status === 'live' && !service.ageRestricted;
              const isDirectLive = isLive && !service.openModalBeforeLaunch;
              const isLiveInfoModal = isLive && Boolean(service.openModalBeforeLaunch);
              const statusText = t.statusLabels[service.status];
              const domainCount = service.clientDomainPatterns?.length ?? 0;
              const liveChildrenCount = service.liveChildren?.length ?? 0;
              const targetHref = service.launchUrl || `https://${service.primaryDomain}`;

              if (isDirectLive) {
                return (
                  <div
                    key={service.id}
                    className="group flex flex-col justify-between p-6 rounded-xl bg-white dark:bg-[#13161C] border border-slate-200 dark:border-[#232732] hover:border-blue-500/60 dark:hover:border-blue-400/60 transition-colors duration-150"
                  >
                    <a
                      href={targetHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                          <ServiceIcon name={service.iconName} />
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors shrink-0" />
                      </div>

                      <h3 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors tracking-tight">
                        {service.name[lang]}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs text-blue-600 dark:text-blue-400">
                        {service.primaryDomain}
                        {service.altDomains && service.altDomains.length > 0
                          ? ` · ${service.altDomains.join(' · ')}`
                          : ''}
                      </p>

                      <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        <span className="font-medium text-emerald-700 dark:text-emerald-400">
                          {statusText}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{service.shortType[lang]}</span>
                        {domainCount > 0 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>
                              {domainCount} {t.clientDomainsCount}
                            </span>
                          </>
                        )}
                        {liveChildrenCount > 0 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                              {liveChildrenCount} {t.liveAppsCount}
                            </span>
                          </>
                        )}
                      </div>

                      <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {service.description[lang]}
                      </p>
                    </a>

                    <div className="mt-5 pt-4 border-t border-slate-100 dark:border-[#1E232D] flex items-center justify-between gap-3 text-xs">
                      <a
                        href={targetHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                      >
                        <span>{t.openService}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>

                      <button
                        type="button"
                        onClick={() => onSelectService(service)}
                        className="inline-flex items-center gap-1 font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                      >
                        <Info className="w-3.5 h-3.5" />
                        <span>{t.inspectService}</span>
                      </button>
                    </div>
                  </div>
                );
              }

              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onSelectService(service)}
                  className={`group text-left flex flex-col justify-between p-6 rounded-xl bg-white dark:bg-[#13161C] border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 cursor-pointer ${
                    service.ageRestricted
                      ? 'border-amber-200 dark:border-amber-900/60 hover:border-amber-400 dark:hover:border-amber-700'
                      : isLiveInfoModal
                        ? 'border-slate-200 dark:border-[#232732] hover:border-blue-500/60 dark:hover:border-blue-400/60'
                        : 'border-slate-200 dark:border-[#232732] hover:border-slate-300 dark:hover:border-[#343B4C]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                          service.ageRestricted
                            ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400'
                            : isLiveInfoModal
                              ? 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400'
                              : 'bg-slate-100 dark:bg-[#1C202B] text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        <ServiceIcon name={service.iconName} />
                      </div>
                      {service.ageRestricted ? (
                        <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                      ) : isLiveInfoModal ? (
                        <Info className="w-4 h-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors shrink-0" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors shrink-0" />
                      )}
                    </div>

                    <h3 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white tracking-tight">
                      {service.name[lang]}
                    </h3>
                    <p
                      className={`mt-0.5 font-mono text-xs ${
                        isLiveInfoModal
                          ? 'text-blue-600 dark:text-blue-400'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {service.primaryDomain}
                      {service.altDomains && service.altDomains.length > 0
                        ? ` · ${service.altDomains.join(' · ')}`
                        : ''}
                    </p>

                    {/* Zero-pill unboxed metadata with middle dots */}
                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      <span
                        className={`font-medium ${
                          service.ageRestricted
                            ? 'text-amber-700 dark:text-amber-400'
                            : isLiveInfoModal
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : service.status === 'coming_soon'
                                ? 'text-violet-700 dark:text-violet-400'
                                : 'text-amber-700 dark:text-amber-400'
                        }`}
                      >
                        {service.ageRestricted ? '21+ Gate' : statusText}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{service.shortType[lang]}</span>
                      {domainCount > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>
                            {domainCount} {t.clientDomainsCount}
                          </span>
                        </>
                      )}
                      {liveChildrenCount > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                            {liveChildrenCount} {t.liveAppsCount}
                          </span>
                        </>
                      )}
                    </div>

                    <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {service.description[lang]}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-[#1E232D] flex items-center justify-between gap-2 text-xs">
                    <span
                      className={`font-medium transition-colors ${
                        service.ageRestricted
                          ? 'text-amber-700 dark:text-amber-400'
                          : isLiveInfoModal
                            ? 'text-blue-600 dark:text-blue-400'
                            : 'text-slate-700 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400'
                      }`}
                    >
                      {service.ageRestricted
                        ? t.verifyAgeToOpen
                        : isLiveInfoModal
                          ? t.viewInfoAndOpen
                          : t.viewDetails}
                    </span>
                    {isLiveInfoModal ? (
                      <ArrowUpRight className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                    ) : (
                      service.sponsor && (
                        <span className="text-slate-400 dark:text-slate-500 truncate">
                          {t.sponsoredBy} {service.sponsor}
                        </span>
                      )
                    )}
                  </div>
                </button>
              );
            })}

            {/* Extensible Roadmap Card on the last page when viewing All without narrow search */}
            {filter === 'all' && !normalizedQuery && safePage === totalPages && (
              <div className="flex flex-col justify-between p-6 rounded-xl border border-dashed border-slate-300 dark:border-[#2C3240] bg-transparent">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-[#171B24] text-slate-500 dark:text-slate-400 flex items-center justify-center">
                    <Plus className="w-5 h-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white tracking-tight">
                    {t.moreServicesTitle}
                  </h3>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    {t.moreServicesDesc}
                  </p>
                </div>
                <p className="mt-5 pt-4 border-t border-slate-200/70 dark:border-[#232732] font-mono text-xs text-slate-400 dark:text-slate-500">
                  *.vz.gay
                </p>
              </div>
            )}
          </div>

          {/* Bottom Pagination Bar */}
          {totalPages > 1 && (
            <div className="mt-8 pt-5 border-t border-slate-200/80 dark:border-[#232732] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                {p.showing} {rangeStart}–{rangeEnd} {p.of} {totalCount} {p.items} · {p.page}{' '}
                {safePage} / {totalPages}
              </p>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg bg-white dark:bg-[#13161C] border border-slate-200 dark:border-[#232732] text-slate-700 dark:text-slate-200 hover:border-blue-500/60 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>{p.prev}</span>
                </button>

                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => {
                  const isActive = pageNum === safePage;
                  return (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => setCurrentPage(pageNum)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`min-w-[32px] h-8 px-2.5 font-mono text-xs font-semibold rounded-lg border transition-colors cursor-pointer tabular-nums ${
                        isActive
                          ? 'bg-blue-600 dark:bg-blue-500 border-blue-600 dark:border-blue-500 text-white'
                          : 'bg-white dark:bg-[#13161C] border-slate-200 dark:border-[#232732] text-slate-700 dark:text-slate-200 hover:border-blue-500/60'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}

                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg bg-white dark:bg-[#13161C] border border-slate-200 dark:border-[#232732] text-slate-700 dark:text-slate-200 hover:border-blue-500/60 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                  <span>{p.next}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setPageSize('all');
                    setCurrentPage(1);
                  }}
                  className="min-w-[40px] h-8 px-2.5 font-mono text-xs font-semibold rounded-lg border transition-colors cursor-pointer bg-white dark:bg-[#13161C] border-slate-200 dark:border-[#232732] text-slate-700 dark:text-slate-200 hover:border-blue-500/60"
                >
                  {p.all}
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}

