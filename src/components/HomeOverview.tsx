import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Crown,
  Globe,
  GraduationCap,
  Info,
  LayoutGrid,
  ShieldCheck,
} from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import { UI_COPY, type Language } from '../data/i18n';
import {
  VZ_DESK_APPS,
  VZ_EDU_MODULES,
  VZ_SERVICES,
  deskToolToService,
  eduModuleToService,
  type VzService,
} from '../data/services';
import { filterToPath } from '../hooks/usePathRouter';
import type { DirectoryFilter } from './ServiceDirectory';
import { ServiceIcon } from './ServiceIcon';

interface HomeOverviewProps {
  lang: Language;
  searchQuery: string;
  onNavigate: (to: string) => void;
  onSelectService: (service: VzService) => void;
}

const HOME_COPY = {
  id: {
    searchMatchTitle: 'Hasil Pencarian Cepat di Ekosistem vz.gay',
    viewAllResults: 'Lihat semua di /services',
    noQuickMatch: 'Tidak ada layanan lokal yang cocok. Tekan Enter pada kotak pencarian untuk mencari di search.vz.gay.',
    liveTitle: 'Layanan Utama yang Sudah Aktif',
    liveSubtitle: 'Layanan ekosistem vz.gay yang sudah online dan dapat langsung diakses sekarang.',
    viewAllLive: 'Lihat semua aplikasi aktif',
    exploreTitle: 'Jelajahi Bagian Portal',
    exploreSubtitle:
      'Setiap bagian kini dipisahkan pada halaman mandiri agar pemuatan halaman utama tetap ringan dan cepat.',
    cards: [
      {
        path: '/services',
        meta: '/services',
        title: 'Direktori Layanan Ekosistem',
        desc: 'Telusuri 64 layanan aktif dan terencana lintas 7 kategori termasuk VZ Journal, VZ Library (5-DB), Convert, Shares, Auth, Unify & Studio.',
      },
      {
        path: '/desk',
        meta: '/desk',
        title: 'VZ Desk Suite (17 Aplikasi Aktif)',
        desc: '17 aplikasi produktivitas, dokumen, 3D, analitik, dan komunikasi + view.vz.gay & pub.vz.gay.',
      },
      {
        path: '/edu',
        meta: '/edu · Segera Hadir',
        title: 'VZ Edu & WiyataxLMS',
        desc: 'Payung edukasi edu.vz.gay yang terhubung dengan VZ Library, Books, Comic, Manga, Science, VZ Journal & WiyataxLMS.',
      },
      {
        path: '/unify',
        meta: '/unify · Pricing',
        title: 'VZ Unify — Langganan All-in-One',
        desc: 'Cetak biru langganan terpadu unify.vz.gay (ala Google One / Meta One) untuk seluruh layanan ekosistem VZ.',
      },
      {
        path: '/live-domains',
        meta: '/live-domains',
        title: 'Sub-Aplikasi Aktif & Peta Domain',
        desc: 'Akses sub-aplikasi yang sudah berjalan beserta matriks opsi domain klien & pengalihan 301.',
      },
      {
        path: '/about',
        meta: '/about · /legal',
        title: 'Akun myaccount.vz.gay & Legal',
        desc: 'Tautan langsung myaccount.vz.gay, naungan galbay, serta pusat Legal & Abuse / DMCA.',
      },
    ],
    categoryTitle: 'Pintasan Kategori Direktori',
    openRoute: 'Buka Halaman',
    pagination: {
      showing: 'Menampilkan',
      of: 'dari',
      items: 'layanan aktif',
      page: 'Halaman',
      perPage: 'Per halaman:',
      all: 'All',
      prev: 'Sebelumnya',
      next: 'Berikutnya',
    },
  },
  en: {
    searchMatchTitle: 'Instant Ecosystem Matches',
    viewAllResults: 'View all in /services',
    noQuickMatch: 'No local service match. Press Enter in the search bar to search the web on search.vz.gay.',
    liveTitle: 'Active Core Services',
    liveSubtitle: 'Top-level vz.gay ecosystem platforms that are live and ready to launch right now.',
    viewAllLive: 'View all live sub-apps',
    exploreTitle: 'Explore Portal Destinations',
    exploreSubtitle:
      'Each section lives on its own dedicated route and is only loaded when you open it.',
    cards: [
      {
        path: '/services',
        meta: '/services',
        title: 'Ecosystem Service Directory',
        desc: 'Browse 64 live and planned services across 7 categories including VZ Journal, VZ Library (5-DB), Convert, Shares, Auth, Unify & Studio.',
      },
      {
        path: '/desk',
        meta: '/desk',
        title: 'VZ Desk Suite (17 Live Apps)',
        desc: '17 live cloud productivity, docs, 3D/design, analytics, and chat apps + view.vz.gay & pub.vz.gay.',
      },
      {
        path: '/edu',
        meta: '/edu · Coming Soon',
        title: 'VZ Edu & WiyataxLMS',
        desc: 'Upcoming edu.vz.gay education hub connected with live VZ Library, Books, Comic, Manga, Science, VZ Journal & WiyataxLMS.',
      },
      {
        path: '/unify',
        meta: '/unify · Pricing',
        title: 'VZ Unify — All-in-One Pricing',
        desc: 'Planned unify.vz.gay all-in-one subscription blueprint (Google One / Meta One style) across all VZ services.',
      },
      {
        path: '/live-domains',
        meta: '/live-domains',
        title: 'Live Sub-Apps & Domain Matrix',
        desc: 'Launch active tools under VZ Desk, Library, Journal, Play & Codeplace and inspect client domain routing.',
      },
      {
        path: '/about',
        meta: '/about · /legal',
        title: 'myaccount.vz.gay & Legal Center',
        desc: 'Direct myaccount.vz.gay access, galbay partner umbrella, and Abuse / DMCA center.',
      },
    ],
    categoryTitle: 'Direct Category Routes',
    openRoute: 'Open Page',
    pagination: {
      showing: 'Showing',
      of: 'of',
      items: 'live services',
      page: 'Page',
      perPage: 'Per page:',
      all: 'All',
      prev: 'Prev',
      next: 'Next',
    },
  },
} as const;

export function HomeOverview({
  lang,
  searchQuery,
  onNavigate,
  onSelectService,
}: HomeOverviewProps) {
  const t = HOME_COPY[lang];
  const dirCopy = UI_COPY[lang].directory;
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const [livePage, setLivePage] = useState(1);
  const [livePageSize, setLivePageSize] = useState<6 | 9 | 12 | 'all'>(6);

  const handleRouteClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(path);
  };

  const liveServices = VZ_SERVICES.filter((svc) => svc.status === 'live');
  const totalLiveCount = liveServices.length;
  const effectiveLivePageSize =
    livePageSize === 'all' ? Math.max(1, totalLiveCount) : livePageSize;
  const totalLivePages =
    livePageSize === 'all' ? 1 : Math.max(1, Math.ceil(totalLiveCount / effectiveLivePageSize));
  const safeLivePage = Math.min(livePage, totalLivePages);
  const liveStartIndex =
    livePageSize === 'all' ? 0 : (safeLivePage - 1) * effectiveLivePageSize;
  const paginatedLiveServices =
    livePageSize === 'all'
      ? liveServices
      : liveServices.slice(liveStartIndex, liveStartIndex + effectiveLivePageSize);
  const liveRangeStart = totalLiveCount === 0 ? 0 : liveStartIndex + 1;
  const liveRangeEnd =
    livePageSize === 'all'
      ? totalLiveCount
      : Math.min(totalLiveCount, liveStartIndex + effectiveLivePageSize);

  const allSearchableServices: VzService[] = [
    ...VZ_SERVICES,
    ...VZ_DESK_APPS.map(deskToolToService),
    ...VZ_EDU_MODULES.map(eduModuleToService),
  ];

  const instantMatches = normalizedQuery
    ? allSearchableServices
        .filter((svc) => {
          const haystack = [
            svc.primaryDomain,
            ...(svc.altDomains ?? []),
            svc.name[lang],
            svc.shortType[lang],
            svc.description[lang],
            ...(svc.clientDomainPatterns ?? []),
          ]
            .join(' ')
            .toLowerCase();
          return haystack.includes(normalizedQuery);
        })
        .slice(0, 6)
    : [];

  const categoryRoutes: { filter: DirectoryFilter; label: string; path: string }[] = [
    { filter: 'live', label: dirCopy.tabs.live, path: filterToPath('live') },
    { filter: 'upcoming', label: dirCopy.tabs.upcoming, path: filterToPath('upcoming') },
    { filter: 'productivity', label: dirCopy.tabs.productivity, path: filterToPath('productivity') },
    { filter: 'web_business', label: dirCopy.tabs.web_business, path: filterToPath('web_business') },
    { filter: 'developer_cloud', label: dirCopy.tabs.developer_cloud, path: filterToPath('developer_cloud') },
    { filter: 'media_content', label: dirCopy.tabs.media_content, path: filterToPath('media_content') },
    { filter: 'education', label: dirCopy.tabs.education, path: filterToPath('education') },
    { filter: 'system_community', label: dirCopy.tabs.system_community, path: filterToPath('system_community') },
  ];

  const routeIcons = [LayoutGrid, Briefcase, GraduationCap, Crown, Globe, ShieldCheck];

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12 sm:space-y-14">
      {/* Instant Search Preview when user types on Home (/) */}
      {normalizedQuery.length > 0 && (
        <section className="p-6 rounded-xl bg-white dark:bg-[#13161C] border border-blue-500/40 dark:border-blue-400/40">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-[#232732]">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              {t.searchMatchTitle}
            </h2>
            <a
              href="/services"
              onClick={(e) => handleRouteClick(e, '/services')}
              className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline"
            >
              <span>{t.viewAllResults}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {instantMatches.length === 0 ? (
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">{t.noQuickMatch}</p>
          ) : (
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {instantMatches.map((svc) => {
                const isDirectLive =
                  svc.status === 'live' && !svc.ageRestricted && !svc.openModalBeforeLaunch;
                const isLiveModal =
                  svc.status === 'live' && !svc.ageRestricted && Boolean(svc.openModalBeforeLaunch);
                const targetHref = svc.launchUrl || `https://${svc.primaryDomain}`;
                if (isDirectLive) {
                  return (
                    <div
                      key={svc.id}
                      className="rounded-lg bg-[#FAFAFA] dark:bg-[#0E1117] border border-slate-200 dark:border-[#232732] hover:border-blue-500/60 dark:hover:border-blue-400/60 transition-colors flex items-stretch justify-between overflow-hidden"
                    >
                      <a
                        href={targetHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex-1 min-w-0 p-4 flex items-start justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600"
                      >
                        <div className="min-w-0">
                          <div className="font-display text-sm font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
                            {svc.name[lang]}
                          </div>
                          <div className="font-mono text-xs text-blue-600 dark:text-blue-400 truncate">
                            {svc.primaryDomain}
                          </div>
                          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 truncate">
                            {svc.shortType[lang]}
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors shrink-0 mt-0.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => onSelectService(svc)}
                        aria-label={`${dirCopy.inspectService} ${svc.name[lang]}`}
                        title={`${dirCopy.inspectService} · ${svc.name[lang]}`}
                        className="px-3 border-l border-slate-200/80 dark:border-[#232732] text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-[#161B24] transition-colors flex items-center justify-center shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600"
                      >
                        <Info className="w-4 h-4" />
                      </button>
                    </div>
                  );
                }
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => onSelectService(svc)}
                    className={`text-left p-4 rounded-lg bg-[#FAFAFA] dark:bg-[#0E1117] border border-slate-200 dark:border-[#232732] transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                      isLiveModal
                        ? 'hover:border-blue-500/60'
                        : 'hover:border-slate-300 dark:hover:border-[#343B4C]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="font-display text-sm font-semibold text-slate-900 dark:text-white truncate">
                        {svc.name[lang]}
                      </div>
                      <div
                        className={`font-mono text-xs truncate ${
                          isLiveModal
                            ? 'text-blue-600 dark:text-blue-400'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {svc.primaryDomain}
                      </div>
                      <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 truncate">
                        {svc.shortType[lang]}
                      </div>
                    </div>
                    {isLiveModal ? (
                      <Info className="w-4 h-4 text-blue-500 shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* 1. Route Gateway Cards (/services, /desk, /edu, /unify, /live-domains, /about) */}
      <section>
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
            {t.exploreTitle}
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            {t.exploreSubtitle}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {t.cards.map((card, idx) => {
            const IconComponent = routeIcons[idx] || LayoutGrid;
            const spanClass = 'lg:col-span-2';
            return (
              <a
                key={card.path}
                href={card.path}
                onClick={(e) => handleRouteClick(e, card.path)}
                className={`${spanClass} group p-5 rounded-xl bg-white dark:bg-[#13161C] border border-slate-200 dark:border-[#232732] hover:border-blue-500/60 dark:hover:border-blue-400/60 transition-colors duration-150 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
                      {card.meta}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-slate-900 dark:text-white">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-slate-100 dark:border-[#1E232D] flex items-center justify-between text-xs font-medium text-blue-600 dark:text-blue-400">
                  <span>{t.openRoute}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </a>
            );
          })}
        </div>

        {/* Category Sub-Route Shortcuts */}
        <div className="mt-5 pt-5 border-t border-slate-200/80 dark:border-[#232732] flex flex-wrap items-center gap-2.5">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mr-1">
            {t.categoryTitle}:
          </span>
          {categoryRoutes.map((cat) => (
            <a
              key={cat.path}
              href={cat.path}
              onClick={(e) => handleRouteClick(e, cat.path)}
              className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#13161C] border border-slate-200 dark:border-[#232732] hover:border-blue-500/60 dark:hover:border-blue-400/60 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap shrink-0"
            >
              <span>{cat.label}</span>
              <span className="ml-1.5 font-mono text-[11px] text-slate-400 dark:text-slate-500">
                {cat.path}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* 2. Live Core Services Spotlight with Lightweight Pagination */}
      <section id="home-live-services">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200 dark:border-[#232732]">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t.liveTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{t.liveSubtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {/* Page Size Switcher (6 / 9 / 12 / All) */}
            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#151922] border border-slate-200/80 dark:border-[#232732] text-xs">
              <span className="px-2 text-slate-500 dark:text-slate-400">{t.pagination.perPage}</span>
              {([6, 9, 12, 'all'] as const).map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => {
                    setLivePageSize(size);
                    setLivePage(1);
                  }}
                  className={`px-2 py-1 font-mono font-medium rounded-md transition-colors cursor-pointer ${
                    livePageSize === size
                      ? 'bg-white dark:bg-[#232938] text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {size === 'all' ? t.pagination.all : size}
                </button>
              ))}
            </div>

            <a
              href="/live-domains"
              onClick={(e) => handleRouteClick(e, '/live-domains')}
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
            >
              <span>{t.viewAllLive}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {paginatedLiveServices.map((service) => {
            const targetHref = service.launchUrl || `https://${service.primaryDomain}`;
            const domainLine =
              service.altDomains && service.altDomains.length > 0
                ? `${service.primaryDomain} · ${service.altDomains.join(' · ')}`
                : service.primaryDomain;

            if (service.openModalBeforeLaunch) {
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onSelectService(service)}
                  className="group text-left p-5 rounded-xl bg-white dark:bg-[#13161C] border border-slate-200 dark:border-[#232732] hover:border-blue-500/60 dark:hover:border-blue-400/60 transition-colors flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                        <ServiceIcon name={service.iconName} className="w-4 h-4" />
                      </div>
                      <Info className="w-4 h-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors shrink-0" />
                    </div>
                    <h3 className="mt-3.5 font-display text-base font-semibold text-slate-900 dark:text-white">
                      {service.name[lang]}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-blue-600 dark:text-blue-400">
                      {domainLine}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-medium text-emerald-700 dark:text-emerald-400">
                        {dirCopy.statusLabels.live}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{service.shortType[lang]}</span>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {service.description[lang]}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-[#1E232D] flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-medium text-blue-600 dark:text-blue-400 truncate pr-2">
                      {dirCopy.viewInfoAndOpen}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                  </div>
                </button>
              );
            }

            return (
              <div
                key={service.id}
                className="group p-5 rounded-xl bg-white dark:bg-[#13161C] border border-slate-200 dark:border-[#232732] hover:border-blue-500/60 dark:hover:border-blue-400/60 transition-colors flex flex-col justify-between"
              >
                <a
                  href={targetHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                      <ServiceIcon name={service.iconName} className="w-4 h-4" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors shrink-0" />
                  </div>
                  <h3 className="mt-3.5 font-display text-base font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {service.name[lang]}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-blue-600 dark:text-blue-400">
                    {service.primaryDomain}
                    {service.altDomains && service.altDomains.length > 0
                      ? ` · ${service.altDomains[0]}`
                      : ''}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-medium text-emerald-700 dark:text-emerald-400">
                      {dirCopy.statusLabels.live}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{service.shortType[lang]}</span>
                  </div>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {service.description[lang]}
                  </p>
                </a>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-[#1E232D] flex items-center justify-between gap-3 text-xs">
                  <a
                    href={targetHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                  >
                    <span>{dirCopy.openService}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex items-center gap-1 font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                  >
                    <Info className="w-3.5 h-3.5" />
                    <span>{dirCopy.inspectService}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pagination Bar (games.vz.gay / ai.wisatamasalalu.kaca.blog/datasets style) */}
        {totalLivePages > 1 && (
          <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-[#232732] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
              {t.pagination.showing} {liveRangeStart}–{liveRangeEnd} {t.pagination.of}{' '}
              {totalLiveCount} {t.pagination.items} · {t.pagination.page} {safeLivePage} /{' '}
              {totalLivePages}
            </p>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                disabled={safeLivePage <= 1}
                onClick={() => setLivePage((prev) => Math.max(1, prev - 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg bg-white dark:bg-[#13161C] border border-slate-200 dark:border-[#232732] text-slate-700 dark:text-slate-200 hover:border-blue-500/60 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>{t.pagination.prev}</span>
              </button>

              {Array.from({ length: totalLivePages }, (_, idx) => idx + 1).map((pageNum) => {
                const isActive = pageNum === safeLivePage;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setLivePage(pageNum)}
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
                disabled={safeLivePage >= totalLivePages}
                onClick={() => setLivePage((prev) => Math.min(totalLivePages, prev + 1))}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg bg-white dark:bg-[#13161C] border border-slate-200 dark:border-[#232732] text-slate-700 dark:text-slate-200 hover:border-blue-500/60 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <span>{t.pagination.next}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setLivePageSize('all');
                  setLivePage(1);
                }}
                className="min-w-[40px] h-8 px-2.5 font-mono text-xs font-semibold rounded-lg border transition-colors cursor-pointer bg-white dark:bg-[#13161C] border-slate-200 dark:border-[#232732] text-slate-700 dark:text-slate-200 hover:border-blue-500/60"
              >
                {t.pagination.all}
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

