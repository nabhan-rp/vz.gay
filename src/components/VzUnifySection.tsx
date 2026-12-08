import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Building2,
  Calculator,
  Check,
  CheckCircle2,
  Code2,
  Coins,
  Copy,
  Crown,
  Gift,
  GraduationCap,
  HardDrive,
  Info,
  Loader2,
  Send,
  Sparkles,
  Ticket,
  UserCheck,
  Zap,
} from 'lucide-react';
import { UI_COPY, type Language } from '../data/i18n';
import { VZ_SERVICES, type VzService } from '../data/services';
import {
  AFFILIATE_LOGIC_PSEUDOCODE,
  UNIFY_PLANS,
  evaluateAffiliateReferral,
  type UnifyBillingCycle,
  type UnifyPlanCategory,
  type UnifyPlanSpec,
} from '../utils/unifyAffiliate';

const SUPPORT_API_BASE_URL = (
  import.meta.env.VITE_SUPPORT_API_URL || 'https://support.vz.gay'
).replace(/\/+$/, '');

const TURNSTILE_SITE_KEY =
  import.meta.env.VITE_SUPPORT_TURNSTILE_SITE_KEY || '0x4AAAAAAGWaOorjmzmCqhEP';

const WAITLIST_STORAGE_KEY = 'vz_unify_waitlist_tickets_v1';

interface SavedWaitlistTicket {
  reference: string;
  planName: string;
  email: string;
  createdAt: string;
}

interface VzUnifySectionProps {
  lang: Language;
  searchQuery: string;
  onSelectService: (service: VzService) => void;
}

function formatIdr(amount: number, lang: Language): string {
  if (amount === 0) {
    return lang === 'id' ? 'Rp 0' : 'IDR 0';
  }
  return `Rp ${amount.toLocaleString('id-ID')}`;
}

function buildDefaultWaitlistMessage(
  plan: UnifyPlanSpec,
  cycle: UnifyBillingCycle,
  wantAffiliate: boolean,
  lang: Language
): string {
  const planName = lang === 'id' ? plan.nameId : plan.nameEn;
  const price =
    cycle === 'annual'
      ? `${formatIdr(plan.annualPriceIdr, lang)} (${lang === 'id' ? 'Tahunan · Hemat 2 Bulan' : 'Annual · Save 2 Months'})`
      : `${formatIdr(plan.monthlyPriceIdr, lang)} (${lang === 'id' ? 'Bulanan' : 'Monthly'})`;

  if (lang === 'id') {
    return `Halo Tim VZ Unify & VZ Support,\n\nSaya ingin mendaftar Waiting List akses awal untuk langganan VZ Unify (unify.vz.gay):\n- Paket Rencana Pilihan: ${planName}\n- Siklus Tagihan: ${price}\n- Minat Program Affiliate (Buy 1 Get 1 · 1 Minggu + Kredit Affiliate): ${wantAffiliate ? 'Ya, mohon daftarkan kode referral/affiliate saya saat rilis' : 'Hanya langganan paket'}\n\nMohon kirimkan notifikasi ke email saya begitu pembayaran QRIS di pay.vz.gay dan checkout unify.vz.gay resmi dibuka. Terima kasih!`;
  }

  return `Hello VZ Unify & VZ Support Team,\n\nI would like to join the early-access Waiting List for VZ Unify (unify.vz.gay):\n- Selected Planned Tier: ${planName}\n- Billing Cycle: ${price}\n- Affiliate Program Interest (Buy 1 Get 1 · 1 Week + Affiliate Credit): ${wantAffiliate ? 'Yes, please reserve my affiliate referral code at launch' : 'Subscription waiting list only'}\n\nPlease notify me by email once QRIS checkout on pay.vz.gay and unify.vz.gay goes live. Thank you!`;
}

export function VzUnifySection({
  lang,
  searchQuery,
  onSelectService,
}: VzUnifySectionProps) {
  const t = UI_COPY[lang].vzUnify;
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const vzUnifyService = VZ_SERVICES.find((svc) => svc.id === 'unify');
  const vzPayService = VZ_SERVICES.find((svc) => svc.id === 'pay');

  // 1. Pricing Tabs & Billing Cycle State
  const [activeCategory, setActiveCategory] = useState<UnifyPlanCategory>('personal');
  const [billingCycle, setBillingCycle] = useState<UnifyBillingCycle>('monthly');

  // 2. Interactive Affiliate Simulator State
  const [simPlanId, setSimPlanId] = useState<string>('sedeng');
  const [simBillingCycle, setSimBillingCycle] = useState<UnifyBillingCycle>('monthly');
  const [simSeatCount, setSimSeatCount] = useState<number>(3);
  const [simReferralsInWeek, setSimReferralsInWeek] = useState<number>(1);
  const [simPriorFreeClaimsInMonth, setSimPriorFreeClaimsInMonth] = useState<number>(0);
  const [simHasActiveAffiliateSub, setSimHasActiveAffiliateSub] = useState<boolean>(false);
  const [showCodeTree, setShowCodeTree] = useState<boolean>(true);

  const simResult = evaluateAffiliateReferral({
    planId: simPlanId,
    billingCycle: simBillingCycle,
    seatCount: simSeatCount,
    referralsInCurrentWeek: simReferralsInWeek,
    priorFreeWeekClaimsInMonth: simPriorFreeClaimsInMonth,
    hasActiveAffiliateSubscription: simHasActiveAffiliateSub,
  });

  // 3. Waiting List Form (support.vz.gay Integration) State
  const waitlistSectionRef = useRef<HTMLDivElement | null>(null);
  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);

  const [waitlistName, setWaitlistName] = useState<string>('');
  const [waitlistEmail, setWaitlistEmail] = useState<string>('');
  const [waitlistPlanId, setWaitlistPlanId] = useState<string>('sedeng');
  const [waitlistCycle, setWaitlistCycle] = useState<UnifyBillingCycle>('monthly');
  const [waitlistWantAffiliate, setWaitlistWantAffiliate] = useState<boolean>(true);
  const [waitlistMessageEdited, setWaitlistMessageEdited] = useState<boolean>(false);
  const [waitlistMessage, setWaitlistMessage] = useState<string>(() => {
    const defaultPlan = UNIFY_PLANS.find((p) => p.id === 'sedeng') || UNIFY_PLANS[3];
    return buildDefaultWaitlistMessage(defaultPlan, 'monthly', true, lang);
  });

  const [turnstileToken, setTurnstileToken] = useState<string>('');
  const [turnstileError, setTurnstileError] = useState<boolean>(false);
  const [submittingWaitlist, setSubmittingWaitlist] = useState<boolean>(false);
  const [waitlistError, setWaitlistError] = useState<string | null>(null);
  const [waitlistTicketRef, setWaitlistTicketRef] = useState<string | null>(null);
  const [copiedRef, setCopiedRef] = useState<boolean>(false);
  const [savedTickets, setSavedTickets] = useState<SavedWaitlistTicket[]>(() => {
    try {
      const raw = localStorage.getItem(WAITLIST_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedWaitlistTicket[]) : [];
    } catch {
      return [];
    }
  });

  // Keep pre-filled message synced with selected plan/cycle/affiliate checkbox unless user manually edited it
  useEffect(() => {
    if (waitlistMessageEdited) return;
    const plan = UNIFY_PLANS.find((p) => p.id === waitlistPlanId) || UNIFY_PLANS[3];
    setWaitlistMessage(
      buildDefaultWaitlistMessage(plan, waitlistCycle, waitlistWantAffiliate, lang)
    );
  }, [waitlistPlanId, waitlistCycle, waitlistWantAffiliate, lang, waitlistMessageEdited]);

  // Load Cloudflare Turnstile for support.vz.gay ticket submission
  useEffect(() => {
    let isMounted = true;

    const renderWidget = () => {
      if (!isMounted || !turnstileContainerRef.current || !window.turnstile) return;
      if (turnstileWidgetIdRef.current) {
        try {
          window.turnstile.remove(turnstileWidgetIdRef.current);
        } catch {
          // ignore cleanup error
        }
        turnstileWidgetIdRef.current = null;
      }

      turnstileContainerRef.current.innerHTML = '';
      try {
        turnstileWidgetIdRef.current = window.turnstile.render(
          turnstileContainerRef.current,
          {
            sitekey: TURNSTILE_SITE_KEY,
            theme: document.documentElement.classList.contains('dark')
              ? 'dark'
              : 'light',
            callback: (token: string) => {
              if (!isMounted) return;
              setTurnstileToken(token);
              setTurnstileError(false);
            },
            'expired-callback': () => {
              if (!isMounted) return;
              setTurnstileToken('');
            },
            'error-callback': () => {
              if (!isMounted) return;
              setTurnstileToken('');
              setTurnstileError(true);
            },
          }
        );
      } catch {
        if (isMounted) setTurnstileError(true);
      }
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[src*="challenges.cloudflare.com/turnstile/v0/api.js"]'
      );
      if (existingScript) {
        existingScript.addEventListener('load', renderWidget);
      } else {
        const script = document.createElement('script');
        script.src =
          'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        script.async = true;
        script.defer = true;
        script.onload = renderWidget;
        script.onerror = () => {
          if (isMounted) setTurnstileError(true);
        };
        document.head.appendChild(script);
      }
    }

    return () => {
      isMounted = false;
      if (turnstileWidgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(turnstileWidgetIdRef.current);
        } catch {
          // ignore
        }
        turnstileWidgetIdRef.current = null;
      }
    };
  }, []);

  const handleSelectPlanForWaitlist = (plan: UnifyPlanSpec) => {
    setWaitlistPlanId(plan.id);
    setWaitlistCycle(billingCycle);
    setWaitlistMessageEdited(false);
    setSimPlanId(plan.id);
    setSimBillingCycle(billingCycle);
    waitlistSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleResetDefaultMessage = () => {
    const plan = UNIFY_PLANS.find((p) => p.id === waitlistPlanId) || UNIFY_PLANS[3];
    setWaitlistMessageEdited(false);
    setWaitlistMessage(
      buildDefaultWaitlistMessage(plan, waitlistCycle, waitlistWantAffiliate, lang)
    );
  };

  const handleSubmitWaitlist = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setWaitlistError(null);
    setWaitlistTicketRef(null);

    const trimmedName = waitlistName.trim();
    const trimmedEmail = waitlistEmail.trim().toLowerCase();
    const trimmedBody = waitlistMessage.trim();
    const selectedPlan =
      UNIFY_PLANS.find((p) => p.id === waitlistPlanId) || UNIFY_PLANS[3];
    const planTitle = lang === 'id' ? selectedPlan.nameId : selectedPlan.nameEn;
    const cycleTitle =
      waitlistCycle === 'annual'
        ? lang === 'id'
          ? 'Tahunan (Hemat 2 Bulan)'
          : 'Annual (Save 2 Months)'
        : lang === 'id'
          ? 'Bulanan'
          : 'Monthly';

    if (!trimmedName || !trimmedEmail || !trimmedBody) {
      setWaitlistError(
        lang === 'id'
          ? 'Mohon lengkapi nama, alamat email aktif, dan pesan singkat Waiting List Anda.'
          : 'Please fill in your name, active email address, and short Waiting List message.'
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setWaitlistError(
        lang === 'id'
          ? 'Format alamat email tidak valid.'
          : 'Please enter a valid email address.'
      );
      return;
    }

    if (!turnstileToken) {
      setWaitlistError(
        lang === 'id'
          ? 'Mohon selesaikan verifikasi keamanan Cloudflare Turnstile terlebih dahulu.'
          : 'Please complete the Cloudflare Turnstile security check before submitting.'
      );
      return;
    }

    const subject = `[WAITLIST VZ UNIFY] ${planTitle} · ${cycleTitle}${
      waitlistWantAffiliate ? ' + Affiliate Buy 1 Get 1' : ''
    }`.slice(0, 200);

    setSubmittingWaitlist(true);
    try {
      const response = await fetch(`${SUPPORT_API_BASE_URL}/api/public/tickets`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customerName: trimmedName,
          reporterEmail: trimmedEmail,
          category: 'unify-waitlist',
          targetUrl: 'https://unify.vz.gay',
          subject,
          body: trimmedBody,
          turnstileToken,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        ticket?: { id?: number; reference?: string };
      } | null;

      if (!response.ok || !data?.ok) {
        throw new Error(
          data?.error ||
            (lang === 'id'
              ? `Gagal mengirim pendaftaran Waiting List (HTTP ${response.status}).`
              : `Failed to submit Waiting List registration (HTTP ${response.status}).`)
        );
      }

      const refCode = data.ticket?.reference || 'VZ-UNIFY-WAITLIST';
      setWaitlistTicketRef(refCode);

      const newEntry: SavedWaitlistTicket = {
        reference: refCode,
        planName: `${planTitle} (${cycleTitle})`,
        email: trimmedEmail,
        createdAt: new Date().toISOString(),
      };
      const updated = [newEntry, ...savedTickets].slice(0, 5);
      setSavedTickets(updated);
      try {
        localStorage.setItem(WAITLIST_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore storage quota errors
      }

      setTurnstileToken('');
      if (turnstileWidgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.reset(turnstileWidgetIdRef.current);
        } catch {
          // ignore
        }
      }
    } catch (err) {
      setWaitlistError(
        err instanceof Error
          ? err.message
          : lang === 'id'
            ? 'Terjadi kendala jaringan saat menghubungi support.vz.gay.'
            : 'A network error occurred while contacting support.vz.gay.'
      );
    } finally {
      setSubmittingWaitlist(false);
    }
  };

  // Filter plans by searchQuery if present, otherwise filter by activeCategory tab
  const filteredPlans = UNIFY_PLANS.filter((plan) => {
    if (!normalizedQuery) {
      return plan.category === activeCategory;
    }
    const haystack = [
      plan.id,
      plan.nameId,
      plan.nameEn,
      plan.subtitleId,
      plan.subtitleEn,
      plan.targetId,
      plan.targetEn,
      plan.convertLimitId,
      plan.convertLimitEn,
      plan.storageLimitId,
      plan.storageLimitEn,
      ...plan.featuresId,
      ...plan.featuresEn,
      'unify',
      'pricing',
      'harga',
      'sunda',
      'affiliate',
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  const matchingPillars = t.pillars.filter((pillar) => {
    if (!normalizedQuery) return true;
    const haystack = [
      pillar.title,
      pillar.domains,
      pillar.desc,
      'unify',
      'unify.vz.gay',
      'pricing',
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  const hasAnyMatch = filteredPlans.length > 0 || matchingPillars.length > 0 || !normalizedQuery;

  const categoryTabs: Array<{
    id: UnifyPlanCategory;
    labelId: string;
    labelEn: string;
    countLabel: string;
    icon: typeof Crown;
  }> = [
    {
      id: 'personal',
      labelId: 'Personal (6 Tier Sunda)',
      labelEn: 'Personal (6 Sunda Tiers)',
      countLabel: 'Rp 0 – Rp 149rb',
      icon: Crown,
    },
    {
      id: 'edu',
      labelId: 'Sekolah & Kampus (VZ Edu)',
      labelEn: 'Schools & Campuses (VZ Edu)',
      countLabel: '3 Tier Institusi',
      icon: GraduationCap,
    },
    {
      id: 'organization',
      labelId: 'Organisasi & Bisnis',
      labelEn: 'Organizations & Business',
      countLabel: 'NGO · Tim · Korporat',
      icon: Building2,
    },
  ];

  return (
    <section
      id="vz-unify"
      className="border-t border-slate-200 dark:border-[#232732] bg-[#FAFAFA] dark:bg-[#0B0D11]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
        {/* Header Row — Full-Width Vertical Stack */}
        <div className="flex flex-col items-start gap-5">
          <div className="w-full max-w-4xl">
            <p className="font-mono text-xs text-violet-700 dark:text-violet-400">
              {t.kicker}
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
              {t.sectionTitle}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {t.sectionSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                waitlistSectionRef.current?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start',
                })
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Ticket className="w-4 h-4" />
              <span>{t.joinWaitlistCta}</span>
            </button>
            <a
              href="https://myaccount.vz.gay"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-[#13161C] border border-slate-200 dark:border-[#232732] hover:border-blue-500/60 dark:hover:border-blue-400/60 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.openMyAccount}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            {vzUnifyService && (
              <button
                type="button"
                onClick={() => onSelectService(vzUnifyService)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-[#13161C] border border-slate-200 dark:border-[#232732] hover:border-blue-500/60 dark:hover:border-blue-400/60 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Info className="w-3.5 h-3.5" />
                <span>{t.inspectBlueprint}</span>
              </button>
            )}
          </div>
        </div>

        {/* Planned Pricing Notice Banner (pay.vz.gay Under Development) */}
        <div className="mt-6 p-4 sm:p-5 rounded-xl bg-amber-50/90 dark:bg-amber-500/10 border border-amber-300/80 dark:border-amber-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-amber-950 dark:text-amber-200">
                {t.plannedNoticeTitle}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-amber-900/90 dark:text-amber-200/85 leading-relaxed">
                {t.plannedNoticeBody}
              </p>
            </div>
          </div>
          {vzPayService && (
            <button
              type="button"
              onClick={() => onSelectService(vzPayService)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-amber-900 dark:text-amber-200 bg-white/80 dark:bg-[#13161C] border border-amber-300 dark:border-amber-500/40 rounded-lg hover:border-amber-500 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Info className="w-3.5 h-3.5" />
              <span>{lang === 'id' ? 'Status pay.vz.gay' : 'pay.vz.gay Status'}</span>
            </button>
          )}
        </div>

        {/* Architectural Summary Strip */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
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
          <div className="mt-8 space-y-12">
            {/* ================= 1. 3-TAB PRICING & BILLING CYCLE SWITCHER ================= */}
            <div>
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-200/80 dark:border-[#232732]">
                {/* 3 Category Tabs */}
                <div className="flex flex-wrap items-center gap-2">
                  {categoryTabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeCategory === tab.id && !normalizedQuery;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveCategory(tab.id)}
                        className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-blue-600 text-white border-blue-600 dark:bg-blue-500 dark:border-blue-500'
                            : 'bg-white dark:bg-[#13161C] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-[#232732] hover:border-blue-500/60'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{lang === 'id' ? tab.labelId : tab.labelEn}</span>
                        <span
                          className={`font-mono text-[11px] px-1.5 py-0.5 rounded ${
                            isActive
                              ? 'bg-white/20 text-white'
                              : 'bg-slate-100 dark:bg-[#1B1F27] text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {tab.countLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Monthly vs Annual (Save 2 Months) Toggle */}
                <div className="inline-flex items-center p-1 rounded-xl bg-slate-200/75 dark:bg-[#161922] border border-slate-300/70 dark:border-[#232732] self-start lg:self-auto">
                  <button
                    type="button"
                    onClick={() => setBillingCycle('monthly')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      billingCycle === 'monthly'
                        ? 'bg-white dark:bg-[#232834] text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {lang === 'id' ? 'Bulanan (Monthly)' : 'Monthly'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setBillingCycle('annual')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      billingCycle === 'annual'
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <span>
                      {lang === 'id'
                        ? 'Tahunan (Gratis 2 Bulan)'
                        : 'Annual (2 Months Free)'}
                    </span>
                    <span
                      className={`font-mono text-[10px] px-1.5 py-0.5 rounded ${
                        billingCycle === 'annual'
                          ? 'bg-white/20 text-white'
                          : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                      }`}
                    >
                      -16.7%
                    </span>
                  </button>
                </div>
              </div>

              {/* Neutral Domain & Institution Note when on Edu or Organization Tab */}
              {(activeCategory === 'edu' || activeCategory === 'organization') &&
                !normalizedQuery && (
                  <div className="mt-4 p-3.5 rounded-xl bg-blue-50/70 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/25 text-xs text-slate-700 dark:text-slate-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="font-semibold text-blue-900 dark:text-blue-300">
                        {lang === 'id'
                          ? 'Dukungan Domain Netral Institusi & Faktur Resmi PT Galbay: '
                          : 'Neutral Institutional Domains & Official PT Galbay Invoicing: '}
                      </span>
                      <span>
                        {lang === 'id'
                          ? 'Sekolah, kampus, dan organisasi yang memerlukan domain formal selain .vz.gay dapat menggunakan domain netral ekosistem seperti *.orgz.top, wiyataxlms.orgz.top, *.isnu.me, atau menghubungkan domain resmi .sch.id / .ac.id / .or.id / .co.id milik institusi.'
                          : 'Schools, universities, and organizations requiring formal domains outside .vz.gay can deploy on neutral ecosystem domains (*.orgz.top, wiyataxlms.orgz.top, *.isnu.me) or bind custom .sch.id / .ac.id / .or.id / .co.id domains.'}
                      </span>
                    </div>
                  </div>
                )}

              {/* Pricing Cards Grid */}
              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredPlans.map((plan) => {
                  const isFree = plan.monthlyPriceIdr === 0;
                  const displayPrice =
                    billingCycle === 'annual'
                      ? formatIdr(plan.annualPriceIdr, lang)
                      : formatIdr(plan.monthlyPriceIdr, lang);
                  const displayUnit =
                    billingCycle === 'annual'
                      ? lang === 'id'
                        ? plan.annualUnitId
                        : plan.annualUnitEn
                      : lang === 'id'
                        ? plan.priceUnitId
                        : plan.priceUnitEn;
                  const features =
                    lang === 'id' ? plan.featuresId : plan.featuresEn;

                  return (
                    <div
                      key={plan.id}
                      className={`p-5 rounded-xl bg-white dark:bg-[#13161C] border transition-colors flex flex-col justify-between ${
                        plan.recommended
                          ? 'border-blue-600 dark:border-blue-400 ring-1 ring-blue-600/20 dark:ring-blue-400/20'
                          : 'border-slate-200 dark:border-[#232732]'
                      }`}
                    >
                      <div>
                        {/* Card Top Row */}
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                            {lang === 'id' ? plan.subtitleId : plan.subtitleEn}
                          </span>
                          {plan.recommended ? (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400">
                              <Sparkles className="w-3.5 h-3.5" />
                              <span>
                                {lang === 'id' ? 'Rekomendasi' : 'Recommended'}
                              </span>
                            </span>
                          ) : isFree ? (
                            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                              {lang === 'id' ? 'Gratis Publik' : 'Free Tier'}
                            </span>
                          ) : (
                            <span className="text-xs font-medium text-amber-700 dark:text-amber-400">
                              {lang === 'id' ? 'Harga Rencana' : 'Planned Price'}
                            </span>
                          )}
                        </div>

                        {/* Plan Title */}
                        <h3 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                          {lang === 'id' ? plan.nameId : plan.nameEn}
                        </h3>

                        {/* Price Row */}
                        <div className="mt-2 flex items-baseline flex-wrap gap-1.5">
                          <span className="font-mono text-2xl font-bold text-slate-900 dark:text-white">
                            {displayPrice}
                          </span>
                          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                            {displayUnit}
                          </span>
                        </div>

                        {billingCycle === 'annual' && !isFree && (
                          <p className="mt-1 font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
                            {lang === 'id'
                              ? `Setara Rp ${Math.round(plan.annualPriceIdr / 12).toLocaleString('id-ID')}/bln · Bayar 10 bulan untuk 12 bulan`
                              : `Equivalent to IDR ${Math.round(plan.annualPriceIdr / 12).toLocaleString('id-ID')}/mo · Pay 10 months for 12`}
                          </p>
                        )}

                        {/* Target User */}
                        <div className="mt-3 pt-3 border-t border-slate-100 dark:border-[#1E232D] space-y-2 text-xs">
                          <div className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
                            <UserCheck className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                            <span>
                              <strong className="font-semibold text-slate-900 dark:text-white">
                                {lang === 'id' ? 'Target: ' : 'Target: '}
                              </strong>
                              {lang === 'id' ? plan.targetId : plan.targetEn}
                            </span>
                          </div>
                          <div className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
                            <Zap className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                            <span>
                              <strong className="font-semibold text-slate-900 dark:text-white">
                                {lang === 'id'
                                  ? 'Limit convert.vz.gay: '
                                  : 'convert.vz.gay Limit: '}
                              </strong>
                              {lang === 'id'
                                ? plan.convertLimitId
                                : plan.convertLimitEn}
                            </span>
                          </div>
                          <div className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
                            <HardDrive className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                            <span>
                              <strong className="font-semibold text-slate-900 dark:text-white">
                                {lang === 'id' ? 'Storage: ' : 'Storage: '}
                              </strong>
                              {lang === 'id'
                                ? plan.storageLimitId
                                : plan.storageLimitEn}
                            </span>
                          </div>
                        </div>

                        {/* Features List */}
                        <ul className="mt-3 pt-3 border-t border-slate-100 dark:border-[#1E232D] space-y-2 text-xs text-slate-700 dark:text-slate-300">
                          {features.map((feat) => (
                            <li key={feat} className="flex items-start gap-2">
                              <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                              <span className="leading-relaxed">{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Card Footer Action */}
                      <div className="mt-5 pt-3 border-t border-slate-100 dark:border-[#1E232D] flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => handleSelectPlanForWaitlist(plan)}
                          className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                            plan.recommended
                              ? 'bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600'
                              : 'bg-slate-100 hover:bg-slate-200 dark:bg-[#1B1F27] dark:hover:bg-[#252A35] text-slate-800 dark:text-slate-200'
                          }`}
                        >
                          <Ticket className="w-3.5 h-3.5" />
                          <span>
                            {lang === 'id'
                              ? 'Pilih & Daftar Waiting List'
                              : 'Select & Join Waiting List'}
                          </span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ================= 2. PROGRAM AFFILIATE & SIMULATOR IF/ELSE-IF/ELSE ================= */}
            <div
              id="unify-affiliate"
              className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#13161C] border border-slate-200 dark:border-[#232732]"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-[#232732]">
                <div>
                  <p className="font-mono text-xs text-blue-600 dark:text-blue-400">
                    {lang === 'id'
                      ? 'PROGRAM AFFILIATE VZ UNIFY (COMING SOON · PRE-PROMOTED)'
                      : 'VZ UNIFY AFFILIATE PROGRAM (COMING SOON · PRE-PROMOTED)'}
                  </p>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                    {lang === 'id'
                      ? 'Buy 1 Get 1 for 1 Week in 1 Month + Konversi Kredit Affiliate'
                      : 'Buy 1 Get 1 for 1 Week in 1 Month + Affiliate Credit Conversion'}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                    {lang === 'id'
                      ? 'Bagikan link/kode affiliate VZ Unify Anda. Saat ada pengguna yang checkout memakai kode affiliate Anda, sistem mengevaluasi bonus gratis +7 hari paket yang sama atau mengonversinya menjadi Kredit Affiliate (ala GoPay Coins untuk Cloud Credit, tabungan langganan, dan diskon jajanserver.com).'
                      : 'Share your VZ Unify affiliate link/code. When a user checks out with your code, the engine grants a +7 days free subscription of the same plan or converts it into Affiliate Credit (redeemable like GoPay Coins for Cloud Credit, subscription renewals, and jajanserver.com discounts).'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowCodeTree((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-[#1B1F27] hover:bg-slate-200 dark:hover:bg-[#252A35] transition-colors cursor-pointer self-start lg:self-auto shrink-0"
                >
                  <Code2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>
                    {showCodeTree
                      ? lang === 'id'
                        ? 'Sembunyikan Pohon Kode Logika'
                        : 'Hide Logic Code Tree'
                      : lang === 'id'
                        ? 'Tampilkan Pohon Kode Logika'
                        : 'Show Logic Code Tree'}
                  </span>
                </button>
              </div>

              {/* 3 Core Affiliate Rule Pillars */}
              <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0E1116] border border-slate-200/80 dark:border-[#232732]">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
                    <Gift className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                    <span>
                      {lang === 'id'
                        ? '1. Gratis 1 Minggu (+7 Hari) Plan Sama'
                        : '1. Free 1 Week (+7 Days) Same Plan'}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {lang === 'id'
                      ? 'Referral ke-1 dalam kurun 1 minggu memberikan pemilik kode gratis langganan plan yang sama selama 1 minggu (+7 hari), termasuk untuk plan Organisasi. Maksimal 2 user (2x klaim +7 hari) dalam 1 bulan.'
                      : 'Your 1st referral within a 1-week window grants a free 1-week (+7 days) subscription of the exact same plan, including Organization tiers. Capped at max 2 users (2 free-week claims) per month.'}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0E1116] border border-slate-200/80 dark:border-[#232732]">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
                    <Coins className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                    <span>
                      {lang === 'id'
                        ? '2. Konversi Kredit: 5% · 2,5% · 10%'
                        : '2. Credit Conversion: 5% · 2.5% · 10%'}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {lang === 'id'
                      ? 'Jika mendapat > 1 orang dalam 1 minggu ( atau melampaui kuota 2 user/bulan), dikonversi menjadi Kredit Affiliate: Personal 5%, Edu 2,5%, Organisasi 10%. Khusus VZ Edu langsung memakai 2,5% sejak orang ke-1 (tidak berlaku gratis 1 minggu).'
                      : 'Referrals beyond 1 person per week (or beyond the 2-user monthly cap) convert into Affiliate Credit: Personal 5%, Edu 2.5%, Organization 10%. VZ Edu plans always use 2.5% starting from the 1st referral (no free week).'}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0E1116] border border-slate-200/80 dark:border-[#232732]">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
                    <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>
                      {lang === 'id'
                        ? '3. Non-Stacking & Tukar Koin JajanServer'
                        : '3. Non-Stacking & JajanServer Coins'}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {lang === 'id'
                      ? 'Klaim +7 hari minggu ke-2 dalam 1 bulan baru aktif setelah benar-benar tidak ada langganan asal affiliate yang sedang aktif. Kredit Affiliate bisa ditukar jadi Credit Cloud, ditabung bayar langganan, atau diskon ala GoPay Coins di jajanserver.com.'
                      : 'A 2nd weekly +7 days claim in 1 month activates only after no affiliate-granted subscription is actively running. Credits can be redeemed for Cloud Credit, saved for renewals, or used like GoPay Coins on jajanserver.com.'}
                  </p>
                </div>
              </div>

              {/* Interactive Affiliate Logic Simulator */}
              <div className="mt-6 p-5 rounded-xl bg-slate-50 dark:bg-[#0E1116] border border-slate-200 dark:border-[#232732]">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <Calculator className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>
                    {lang === 'id'
                      ? 'Simulator Interaktif Mesin Aturan Affiliate (If / Else-If / Else)'
                      : 'Interactive Affiliate Rule Engine Simulator (If / Else-If / Else)'}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Plan Selector */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {lang === 'id'
                        ? 'Paket yang Di-checkout Referral'
                        : 'Plan Checked Out by Referral'}
                    </label>
                    <select
                      value={simPlanId}
                      onChange={(e) => setSimPlanId(e.target.value)}
                      className="mt-1.5 w-full px-3 py-2 rounded-lg text-xs font-medium bg-white dark:bg-[#13161C] border border-slate-300 dark:border-[#232732] text-slate-900 dark:text-white"
                    >
                      {UNIFY_PLANS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {lang === 'id' ? p.nameId : p.nameEn} (
                          {formatIdr(
                            simBillingCycle === 'annual'
                              ? p.annualPriceIdr
                              : p.monthlyPriceIdr,
                            lang
                          )}
                          )
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Billing Cycle & Seats */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {lang === 'id'
                        ? 'Siklus Tagihan Referral'
                        : 'Referral Billing Cycle'}
                    </label>
                    <div className="mt-1.5 flex items-center gap-2">
                      <select
                        value={simBillingCycle}
                        onChange={(e) =>
                          setSimBillingCycle(e.target.value as UnifyBillingCycle)
                        }
                        className="w-full px-3 py-2 rounded-lg text-xs font-medium bg-white dark:bg-[#13161C] border border-slate-300 dark:border-[#232732] text-slate-900 dark:text-white"
                      >
                        <option value="monthly">
                          {lang === 'id' ? 'Bulanan (1 Bulan)' : 'Monthly (1 Month)'}
                        </option>
                        <option value="annual">
                          {lang === 'id'
                            ? 'Tahunan (Bayar 10 Bulan)'
                            : 'Annual (Pay 10 Months)'}
                        </option>
                      </select>
                      {simPlanId === 'org-tim-bisnis' && (
                        <input
                          type="number"
                          min={3}
                          max={100}
                          value={simSeatCount}
                          onChange={(e) =>
                            setSimSeatCount(Math.max(3, Number(e.target.value) || 3))
                          }
                          title={
                            lang === 'id'
                              ? 'Jumlah anggota tim (Min. 3)'
                              : 'Team member seats (Min. 3)'
                          }
                          className="w-20 px-2.5 py-2 rounded-lg text-xs font-mono bg-white dark:bg-[#13161C] border border-slate-300 dark:border-[#232732] text-slate-900 dark:text-white"
                        />
                      )}
                    </div>
                  </div>

                  {/* Referrals in Current 1-Week Window */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {lang === 'id'
                        ? 'Jumlah Referral di Minggu Ini'
                        : 'Referrals in Current 1-Week Window'}
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={50}
                      value={simReferralsInWeek}
                      onChange={(e) =>
                        setSimReferralsInWeek(Math.max(1, Number(e.target.value) || 1))
                      }
                      className="mt-1.5 w-full px-3 py-2 rounded-lg text-xs font-mono bg-white dark:bg-[#13161C] border border-slate-300 dark:border-[#232732] text-slate-900 dark:text-white"
                    />
                  </div>

                  {/* Prior Free-Week Claims in Current Month (0, 1, 2) */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {lang === 'id'
                        ? 'Klaim Gratis Mingguan Bulan Ini (Maks 2)'
                        : 'Prior Free-Week Claims This Month (Max 2)'}
                    </label>
                    <select
                      value={simPriorFreeClaimsInMonth}
                      onChange={(e) =>
                        setSimPriorFreeClaimsInMonth(Number(e.target.value))
                      }
                      className="mt-1.5 w-full px-3 py-2 rounded-lg text-xs font-medium bg-white dark:bg-[#13161C] border border-slate-300 dark:border-[#232732] text-slate-900 dark:text-white"
                    >
                      <option value={0}>
                        {lang === 'id'
                          ? '0 user sebelumnya (Kuota bulan ini masih 2)'
                          : '0 prior users (2 monthly slots available)'}
                      </option>
                      <option value={1}>
                        {lang === 'id'
                          ? '1 user sebelumnya di minggu lalu (Sisa 1 slot)'
                          : '1 prior user in an earlier week (1 slot left)'}
                      </option>
                      <option value={2}>
                        {lang === 'id'
                          ? '2 user sebelumnya (Batas 2 user/bulan penuh)'
                          : '2 prior users (Max 2 users/month reached)'}
                      </option>
                    </select>
                  </div>
                </div>

                {/* Checkbox for currently active affiliate subscription */}
                <div className="mt-3 flex items-center gap-2">
                  <input
                    id="sim-active-aff-sub"
                    type="checkbox"
                    checked={simHasActiveAffiliateSub}
                    onChange={(e) => setSimHasActiveAffiliateSub(e.target.checked)}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <label
                    htmlFor="sim-active-aff-sub"
                    className="text-xs text-slate-700 dark:text-slate-300 cursor-pointer"
                  >
                    {lang === 'id'
                      ? 'Simulasikan kondisi: Saat ini saya masih memiliki langganan aktif yang didapat dari affiliate sebelumnya (uji aturan antrean non-stacking +7 hari)'
                      : 'Simulate condition: I currently have an active affiliate-granted subscription running (test non-stacking +7 days queue rule)'}
                  </label>
                </div>

                {/* Live Output Metrics */}
                <div className="mt-4 pt-4 border-t border-slate-200 dark:border-[#232732] grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-lg bg-white dark:bg-[#13161C] border border-slate-200 dark:border-[#232732]">
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {lang === 'id'
                        ? 'Bonus Langganan Gratis (Plan Sama)'
                        : 'Free Subscription Bonus (Same Plan)'}
                    </div>
                    <div className="mt-1 font-mono text-base font-bold text-blue-600 dark:text-blue-400">
                      {simResult.freeDaysGranted > 0
                        ? `+${simResult.freeDaysGranted} ${lang === 'id' ? 'Hari (1 Minggu)' : 'Days (1 Week)'}`
                        : lang === 'id'
                          ? '0 Hari (Konversi Kredit)'
                          : '0 Days (Credit Conversion)'}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {lang === 'id'
                        ? `Kuota klaim bulan ini: ${simResult.freeWeekClaimCountAfter}/2 user`
                        : `Monthly free-week cap: ${simResult.freeWeekClaimCountAfter}/2 users`}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-lg bg-white dark:bg-[#13161C] border border-slate-200 dark:border-[#232732]">
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {lang === 'id'
                        ? `Kredit Affiliate (${simResult.creditRatePercent}% · ${simResult.creditConvertedReferralsCount} referral)`
                        : `Affiliate Credit (${simResult.creditRatePercent}% · ${simResult.creditConvertedReferralsCount} referral[s])`}
                    </div>
                    <div className="mt-1 font-mono text-base font-bold text-emerald-700 dark:text-emerald-400">
                      {formatIdr(simResult.affiliateCreditIdr, lang)}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {lang === 'id'
                        ? 'Tukar: Cloud Credit · Tabungan Unify · Koin jajanserver.com'
                        : 'Redeem: Cloud Credit · Unify Balance · jajanserver.com Coins'}
                    </div>
                  </div>

                  <div className="p-3.5 rounded-lg bg-white dark:bg-[#13161C] border border-slate-200 dark:border-[#232732]">
                    <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {lang === 'id'
                        ? 'Status Aktivasi & Cabang Logika'
                        : 'Activation Status & Logic Branch'}
                    </div>
                    <div className="mt-1 font-mono text-xs font-bold text-slate-900 dark:text-white">
                      {simResult.activationStatus === 'immediate_activation'
                        ? lang === 'id'
                          ? 'Aktif Langsung (+7 Hari)'
                          : 'Activates Immediately (+7 Days)'
                        : simResult.activationStatus ===
                            'queued_after_active_affiliate_ends'
                          ? lang === 'id'
                            ? 'Antre Non-Stacking (+7 Hari setelah sub affiliate habis)'
                            : 'Queued Non-Stacking (+7 Days after active affiliate ends)'
                          : simResult.activationStatus === 'not_applicable_edu'
                            ? lang === 'id'
                              ? 'VZ Edu: Langsung 2,5% Kredit Affiliate'
                              : 'VZ Edu: Direct 2.5% Affiliate Credit'
                            : simResult.activationStatus === 'cap_reached_credit_only'
                              ? lang === 'id'
                                ? 'Kuota 2/2 Penuh: 100% Jadi Kredit Affiliate'
                                : '2/2 Cap Reached: 100% Affiliate Credit'
                              : lang === 'id'
                                ? 'Tier Gratis (Membutuhkan Checkout Berbayar)'
                                : 'Free Tier (Requires Paid Checkout)'}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-violet-700 dark:text-violet-400 truncate">
                      {simResult.ruleBranchCode}
                    </div>
                  </div>
                </div>

                {/* Human-readable explanation of the evaluated branch */}
                <div className="mt-3 p-3 rounded-lg bg-blue-50/70 dark:bg-blue-500/10 border border-blue-200/80 dark:border-blue-500/25 text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
                  {lang === 'id'
                    ? simResult.explanationId
                    : simResult.explanationEn}
                </div>
              </div>

              {/* Code Tree / Pseudocode Block */}
              {showCodeTree && (
                <div className="mt-4 rounded-xl overflow-hidden border border-slate-200 dark:border-[#232732] bg-[#0D1017] text-slate-200">
                  <div className="px-4 py-2 bg-[#141821] border-b border-[#232732] flex items-center justify-between text-xs font-mono text-slate-400">
                    <span>unify-affiliate-engine.ts · if / else if / else decision tree</span>
                    <span>Personal 5% · Edu 2.5% · Organization 10%</span>
                  </div>
                  <pre className="p-4 text-xs font-mono leading-relaxed overflow-x-auto text-emerald-300">
                    <code>{AFFILIATE_LOGIC_PSEUDOCODE}</code>
                  </pre>
                </div>
              )}
            </div>

            {/* ================= 3. WAITING LIST FORM INTEGRATED WITH SUPPORT.VZ.GAY ================= */}
            <div
              ref={waitlistSectionRef}
              id="unify-waitlist"
              className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#13161C] border border-blue-500/50 dark:border-blue-400/40"
            >
              <div className="max-w-3xl">
                <p className="font-mono text-xs text-blue-600 dark:text-blue-400">
                  {lang === 'id'
                    ? 'WAITING LIST RESMI · TERINTEGRASI TIKET SUPPORT.VZ.GAY'
                    : 'OFFICIAL WAITING LIST · INTEGRATED WITH SUPPORT.VZ.GAY TICKETS'}
                </p>
                <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  {lang === 'id'
                    ? 'Daftar Waiting List VZ Unify & Reservasi Kode Affiliate'
                    : 'Join the VZ Unify Waiting List & Reserve Your Affiliate Code'}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {lang === 'id'
                    ? 'Kirimkan email serta pesan singkat bawaan di bawah ini untuk masuk ke antrean Waiting List langganan VZ Unify dan program Affiliate. Pendaftaran Anda langsung tercatat sebagai tiket resmi di support.vz.gay.'
                    : 'Submit your email and the pre-filled short message below to join the VZ Unify subscription and Affiliate program Waiting List. Your registration is logged directly as an official ticket on support.vz.gay.'}
                </p>
              </div>

              <form onSubmit={handleSubmitWaitlist} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {lang === 'id'
                        ? 'Nama Lengkap / Nama Institusi *'
                        : 'Full Name / Institution Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={120}
                      value={waitlistName}
                      onChange={(e) => setWaitlistName(e.target.value)}
                      placeholder={
                        lang === 'id'
                          ? 'Contoh: Kang Asep / SMA Negeri 1 / PT Kreatif'
                          : 'e.g. Alex Pratama / State High School / Creative Studio'
                      }
                      className="mt-1.5 w-full px-3.5 py-2.5 rounded-lg text-xs sm:text-sm bg-slate-50 dark:bg-[#0E1116] border border-slate-300 dark:border-[#232732] text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {lang === 'id'
                        ? 'Alamat Email Aktif (Untuk Notifikasi & Kode Affiliate) *'
                        : 'Active Email Address (For Launch Notice & Affiliate Code) *'}
                    </label>
                    <input
                      type="email"
                      required
                      maxLength={254}
                      value={waitlistEmail}
                      onChange={(e) => setWaitlistEmail(e.target.value)}
                      placeholder="nama@domain.com"
                      className="mt-1.5 w-full px-3.5 py-2.5 rounded-lg text-xs sm:text-sm bg-slate-50 dark:bg-[#0E1116] border border-slate-300 dark:border-[#232732] text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {lang === 'id'
                        ? 'Paket Rencana VZ Unify yang Diminati'
                        : 'Interested VZ Unify Planned Tier'}
                    </label>
                    <select
                      value={waitlistPlanId}
                      onChange={(e) => setWaitlistPlanId(e.target.value)}
                      className="mt-1.5 w-full px-3.5 py-2.5 rounded-lg text-xs sm:text-sm bg-slate-50 dark:bg-[#0E1116] border border-slate-300 dark:border-[#232732] text-slate-900 dark:text-white"
                    >
                      {UNIFY_PLANS.map((plan) => (
                        <option key={plan.id} value={plan.id}>
                          {lang === 'id' ? plan.nameId : plan.nameEn} —{' '}
                          {formatIdr(
                            waitlistCycle === 'annual'
                              ? plan.annualPriceIdr
                              : plan.monthlyPriceIdr,
                            lang
                          )}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {lang === 'id'
                        ? 'Preferensi Siklus Tagihan & Affiliate'
                        : 'Preferred Billing Cycle & Affiliate'}
                    </label>
                    <div className="mt-1.5 flex flex-wrap items-center gap-3">
                      <select
                        value={waitlistCycle}
                        onChange={(e) =>
                          setWaitlistCycle(e.target.value as UnifyBillingCycle)
                        }
                        className="px-3.5 py-2.5 rounded-lg text-xs sm:text-sm bg-slate-50 dark:bg-[#0E1116] border border-slate-300 dark:border-[#232732] text-slate-900 dark:text-white"
                      >
                        <option value="monthly">
                          {lang === 'id' ? 'Bulanan (Monthly)' : 'Monthly'}
                        </option>
                        <option value="annual">
                          {lang === 'id'
                            ? 'Tahunan (Gratis 2 Bulan)'
                            : 'Annual (2 Months Free)'}
                        </option>
                      </select>

                      <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={waitlistWantAffiliate}
                          onChange={(e) =>
                            setWaitlistWantAffiliate(e.target.checked)
                          }
                          className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span>
                          {lang === 'id'
                            ? 'Ikut Program Affiliate (Buy 1 Get 1)'
                            : 'Join Affiliate Program (Buy 1 Get 1)'}
                        </span>
                      </label>
                    </div>
                  </div>
                </div>

                {/* Pre-filled Short Message about Subscription/Premium/Affiliate */}
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {lang === 'id'
                        ? 'Pesan Singkat Bawaan (Tentang Subscription / Premium / Affiliate — Dapat Diedit) *'
                        : 'Pre-filled Short Message (About Subscription / Premium / Affiliate — Editable) *'}
                    </label>
                    {waitlistMessageEdited && (
                      <button
                        type="button"
                        onClick={handleResetDefaultMessage}
                        className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                      >
                        {lang === 'id'
                          ? 'Kembalikan Pesan Bawaan'
                          : 'Reset Default Message'}
                      </button>
                    )}
                  </div>
                  <textarea
                    rows={5}
                    required
                    maxLength={4000}
                    value={waitlistMessage}
                    onChange={(e) => {
                      setWaitlistMessageEdited(true);
                      setWaitlistMessage(e.target.value);
                    }}
                    className="mt-1.5 w-full px-3.5 py-2.5 rounded-lg text-xs sm:text-sm font-mono bg-slate-50 dark:bg-[#0E1116] border border-slate-300 dark:border-[#232732] text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 leading-relaxed"
                  />
                </div>

                {/* Turnstile + Submit Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <div>
                    <div ref={turnstileContainerRef} className="min-h-[65px]" />
                    {turnstileError && (
                      <p className="mt-1 text-xs text-amber-600 dark:text-amber-400">
                        {lang === 'id'
                          ? 'Widget Turnstile sedang memuat ulang. Pastikan koneksi ke challenges.cloudflare.com tidak diblokir.'
                          : 'Turnstile security widget could not be initialized. Please ensure challenges.cloudflare.com is reachable.'}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submittingWaitlist}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-60 transition-colors cursor-pointer shrink-0"
                  >
                    {submittingWaitlist ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>
                          {lang === 'id'
                            ? 'Mengirim ke support.vz.gay...'
                            : 'Submitting to support.vz.gay...'}
                        </span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>
                          {lang === 'id'
                            ? 'Kirim Waiting List ke support.vz.gay'
                            : 'Submit Waiting List to support.vz.gay'}
                        </span>
                      </>
                    )}
                  </button>
                </div>

                {waitlistError && (
                  <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 text-xs text-rose-700 dark:text-rose-300 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{waitlistError}</span>
                  </div>
                )}

                {waitlistTicketRef && (
                  <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-300 dark:border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs sm:text-sm font-bold text-emerald-950 dark:text-emerald-200">
                          {lang === 'id'
                            ? 'Berhasil Terdaftar di Waiting List VZ Unify (support.vz.gay)!'
                            : 'Successfully Registered on VZ Unify Waiting List (support.vz.gay)!'}
                        </div>
                        <p className="mt-0.5 text-xs text-emerald-800 dark:text-emerald-300">
                          {lang === 'id'
                            ? `Nomor referensi tiket Waiting List Anda: ${waitlistTicketRef}. Simpan kode ini untuk memantau status atau klaim akses awal Affiliate di support.vz.gay.`
                            : `Your Waiting List ticket reference is ${waitlistTicketRef}. Save this reference to track your status or early-access Affiliate claim at support.vz.gay.`}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(waitlistTicketRef);
                        setCopiedRef(true);
                        setTimeout(() => setCopiedRef(false), 2000);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-white dark:bg-[#13161C] border border-emerald-300 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-300 cursor-pointer shrink-0"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>
                        {copiedRef
                          ? lang === 'id'
                            ? 'Tersalin!'
                            : 'Copied!'
                          : waitlistTicketRef}
                      </span>
                    </button>
                  </div>
                )}
              </form>

              {savedTickets.length > 0 && (
                <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-[#232732]">
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {lang === 'id'
                      ? 'Riwayat Pendaftaran Waiting List Anda (Tersimpan di Browser):'
                      : 'Your Recent Waiting List Registrations (Saved in Browser):'}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {savedTickets.map((item) => (
                      <a
                        key={`${item.reference}-${item.createdAt}`}
                        href="https://support.vz.gay"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#1B1F27] border border-slate-200 dark:border-[#232732] text-xs font-mono text-slate-700 dark:text-slate-300 hover:border-blue-500/50"
                      >
                        <span className="font-bold text-blue-600 dark:text-blue-400">
                          {item.reference}
                        </span>
                        <span>· {item.planName}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* ================= 4. ECOSYSTEM VERTICALS BUNDLED UNDER VZ UNIFY ================= */}
            {matchingPillars.length > 0 && (
              <div>
                <div className="pb-3 border-b border-slate-200/80 dark:border-[#232732]">
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {t.pillarsHeading}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    {t.pillarsSubtitle}
                  </p>
                </div>

                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {matchingPillars.map((pillar) => (
                    <div
                      key={pillar.title}
                      className="p-5 rounded-xl bg-white dark:bg-[#13161C] border border-slate-200 dark:border-[#232732]"
                    >
                      <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                        {pillar.title}
                      </h4>
                      <p className="mt-1 font-mono text-xs text-blue-600 dark:text-blue-400">
                        {pillar.domains}
                      </p>
                      <p className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
