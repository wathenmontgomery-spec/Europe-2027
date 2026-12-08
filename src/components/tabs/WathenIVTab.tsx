import React from 'react';
import {
  AlertOctagon,
  BedDouble,
  Check,
  ExternalLink,
  GraduationCap,
  MapPin,
  Navigation,
  PoundSterling,
  ShieldAlert,
  Wallet,
} from 'lucide-react';
import {
  DECISION_DEADLINES,
  VERIFIED_LINKS,
  WATHEN_CHECKLIST,
} from '../../data/tripData';
import { TripSelections } from '../../types';
import { getAppleMapsUrl, getGoogleMapsUrl } from '../../utils/mapLinks';
import { CountdownChip } from '../CountdownChip';
import { InteractiveMap } from '../InteractiveMap';
import { PassportStamp } from '../PassportStamp';

interface WathenIVTabProps {
  selections: TripSelections;
  nowMs: number;
  onToggleWathenItem: (id: string) => void;
}

export const WathenIVTab: React.FC<WathenIVTabProps> = ({
  selections,
  nowMs,
  onToggleWathenItem,
}) => {
  const isepDeadline = DECISION_DEADLINES.find((d) => d.id === 'isep-insurance')!;
  const etaDeadline = DECISION_DEADLINES.find((d) => d.id === 'uk-etas')!;

  const completedCount = WATHEN_CHECKLIST.filter(
    (item) => selections.wathenChecklist[item.id]
  ).length;
  const pct = Math.round((completedCount / WATHEN_CHECKLIST.length) * 100);

  return (
    <div className="space-y-5">
      {/* Student Header Hero */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-york via-emerald-dark to-ink p-5 text-white shadow-elevated sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-amber-200">
              <GraduationCap className="h-3.5 w-3.5" />
              <span>Wathen IV Move-In Mode · Standalone Student Hub</span>
            </div>
            <h1 className="mt-2.5 font-display text-2xl font-bold leading-tight sm:text-3xl">
              Dean College → University of Bradford
            </h1>
            <p className="mt-1 text-sm text-emerald-100 sm:text-base">
              ISEP Exchange · Spring Term · Official Arrival:{' '}
              <strong className="text-white">Monday, January 11, 2027</strong>
            </p>
            <p className="mt-0.5 text-xs text-emerald-200/90">
              Last Date of ISEP Benefits: <strong>May 31, 2027</strong> (17 Weeks)
            </p>
          </div>
          <PassportStamp
            label="BRADFORD '27"
            sublabel="ISEP EXCHANGE"
            tone="brass"
            rotate="right"
            className="bg-white/95"
          />
        </div>

        {/* Two Key Student Timers */}
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          <div className="rounded-xl bg-white/10 p-3 backdrop-blur-sm">
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-200">
              ISEP Health Insurance &amp; Dec Modules
            </p>
            <p className="mb-1.5 text-xs text-white/85">{isepDeadline.deadlineDisplay}</p>
            <CountdownChip
              isoTimestamp={isepDeadline.isoTimestamp}
              nowMs={nowMs}
              completed={Boolean(selections.completedDeadlines[isepDeadline.id])}
              compact
            />
          </div>
          <div className="rounded-xl bg-white/10 p-3 backdrop-blur-sm">
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-200">
              UK ETA (£16 GBP · All 3 Travelers)
            </p>
            <p className="mb-1.5 text-xs text-white/85">{etaDeadline.deadlineDisplay}</p>
            <CountdownChip
              isoTimestamp={etaDeadline.isoTimestamp}
              nowMs={nowMs}
              completed={Boolean(selections.completedDeadlines[etaDeadline.id])}
              compact
            />
          </div>
        </div>
      </section>

      {/* CRIMSON BORDER SURVIVAL CARD */}
      <section className="overflow-hidden rounded-2xl border-2 border-crimson-rail bg-white shadow-card">
        <div className="bg-crimson-rail px-4 py-3.5 text-white sm:px-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <AlertOctagon className="h-5 w-5 shrink-0 text-amber-200" />
              <h2 className="font-display text-lg font-bold sm:text-xl">
                Heathrow Border Survival Protocol
              </h2>
            </div>
            <PassportStamp
              label="NO eGATES"
              sublabel="HUMAN OFFICER"
              tone="crimson"
              rotate="left"
              className="bg-white"
            />
          </div>
          <p className="mt-1.5 font-editorial text-lg italic leading-snug text-rose-100">
            “Don&apos;t Pull a Griswold at Customs: Wathen IV Must Skip the eGates &amp; See a
            Human Border Officer!”
          </p>
        </div>

        <div className="space-y-3 p-4 sm:p-5">
          <div className="flex items-start gap-3 rounded-xl border border-crimson-rail/20 bg-crimson-light/45 p-3.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-crimson-rail text-xs font-extrabold text-white">
              1
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-extrabold text-ink">
                Apply for UK ETA (£16 GBP, Valid 2 Years)
              </h3>
              <p className="mt-0.5 text-sm text-slate-700">
                Submit via the official GOV.UK ETA portal by <strong>Fri, Dec 18</strong> to
                beat Christmas UKVI backlogs (~3 working days).
              </p>
              <a
                href={VERIFIED_LINKS.ukEta}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-crimson-rail px-3.5 py-2 text-xs font-bold text-white transition hover:bg-crimson-dark"
              >
                <span>Open GOV.UK ETA Application</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-crimson-rail/20 bg-crimson-light/45 p-3.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-crimson-rail text-xs font-extrabold text-white">
              2
            </span>
            <div>
              <h3 className="text-sm font-extrabold text-ink">
                DO NOT Use Heathrow Automated eGates
              </h3>
              <p className="mt-0.5 text-sm text-slate-700">
                Even though US passports normally qualify for eGates, ISEP exchange students
                entering for a single semester <strong>must see a staffed UK Border Force officer</strong>{' '}
                and show a <strong>printed ISEP contract + University of Bradford acceptance letter</strong>{' '}
                (keep in carry-on backpack!).
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-emerald-york/25 bg-emerald-light/45 p-3.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-york text-xs font-extrabold text-white">
              3
            </span>
            <div>
              <h3 className="text-sm font-extrabold text-ink">
                Never Route Through Ireland (Compliant ✓)
              </h3>
              <p className="mt-0.5 text-sm text-slate-700">
                Entering via Dublin/Ireland bypasses UK immigration stamps. Flying nonstop{' '}
                <strong>IAD → LHR</strong> directly into Heathrow keeps Wathen IV 100%
                immigration-compliant!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* THE GREEN HOUSING CARD */}
      <section className="editorial-card p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-emerald-york">
              On-Campus Student Village · 2–5 Min Walk to Class
            </p>
            <h2 className="font-display text-xl font-bold text-ink">
              The Green — University of Bradford
            </h2>
            <p className="mt-0.5 flex items-center gap-1 text-sm font-medium text-slate-600">
              <MapPin className="h-4 w-4 shrink-0 text-emerald-york" />
              <span>De Walden Way, Bradford BD7 1BP, UK</span>
            </p>
          </div>
          <PassportStamp label="APPROVED" sublabel="BEDDING INCLUDED" tone="emerald" rotate="right" />
        </div>

        {/* Griswold Packing Win */}
        <div className="mt-3 rounded-xl border border-emerald-york/25 bg-emerald-light/55 p-3.5">
          <div className="flex items-start gap-2.5">
            <BedDouble className="mt-0.5 h-5 w-5 shrink-0 text-emerald-york" />
            <div>
              <p className="font-editorial text-lg font-semibold italic leading-snug text-emerald-dark">
                “More Room in the Suitcases: The Green Includes Sheets, Duvet, Pillows &amp;
                Towels!”
              </p>
              <p className="mt-1 text-sm text-slate-700">
                Leave bulky bedding at home—your <strong>Classic Ensuite</strong> (private
                shower + shared kitchen) comes with a complimentary arrival bedding pack.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-mist p-3.5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Room Setup
            </p>
            <p className="mt-1 text-sm font-bold text-ink">
              Classic Ensuite · Private Bath + Shared Kitchen
            </p>
            <p className="mt-1 text-xs text-slate-600">
              2–5 minute walk to University of Bradford Richmond Building &amp; campus gym.
            </p>
          </div>
          <div className="rounded-xl border border-brass-luggage/30 bg-brass-light/60 p-3.5">
            <p className="flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-brass-dark">
              <ShieldAlert className="h-3.5 w-3.5" />
              <span>£50 GBP Refundable Deposit ONLY</span>
            </p>
            <p className="mt-1 text-sm font-bold text-ink">
              ISEP Exchange Already Covers Housing!
            </p>
            <p className="mt-1 text-xs text-slate-700">
              Only pay the £50 refundable key/damage deposit. Flag any stray accommodation
              invoice directly to ISEP immediately.
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href={VERIFIED_LINKS.theGreen}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-york px-3.5 py-2 text-xs font-bold text-white transition hover:bg-emerald-dark"
          >
            <span>The Green Official Page</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href={getAppleMapsUrl('The Green University of Bradford', 53.7908, -1.7689)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-ink px-3.5 py-2 text-xs font-bold text-white transition hover:bg-slate-800"
          >
            <Navigation className="h-3.5 w-3.5" />
            <span>Apple Maps</span>
          </a>
          <a
            href={getGoogleMapsUrl(
              'The Green University of Bradford',
              'De Walden Way, Bradford BD7 1BP, UK',
              53.7908,
              -1.7689
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-ink transition hover:bg-slate-50"
          >
            <MapPin className="h-3.5 w-3.5" />
            <span>Google Maps</span>
          </a>
        </div>
      </section>

      {/* £1,140 GBP MEAL STIPEND TRACKER */}
      <section className="editorial-card p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brass-luggage">
              ISEP Dining Stipend Cashflow
            </p>
            <h2 className="font-display text-xl font-bold text-ink">
              £1,140 GBP Meal Stipend Timeline
            </h2>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-light px-3 py-1 text-sm font-extrabold text-emerald-york">
            <PoundSterling className="h-4 w-4" />
            <span>£67/wk × 17 wks</span>
          </span>
        </div>

        {/* 17-Week Visual Timeline */}
        <div className="mt-4">
          <div className="grid grid-cols-17 gap-1 overflow-hidden rounded-xl bg-mist p-2">
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg border border-brass-luggage/40 bg-brass-light p-2.5">
                <p className="text-[11px] font-extrabold uppercase text-brass-dark">
                  Weeks 1–2
                </p>
                <p className="mt-0.5 text-xs font-bold text-ink">US Card Buffer</p>
                <p className="mt-0.5 text-[11px] text-slate-600">
                  Open UK bank account at Welcome &amp; Induction
                </p>
              </div>
              <div className="rounded-lg border-2 border-emerald-york bg-emerald-light p-2.5">
                <p className="text-[11px] font-extrabold uppercase text-emerald-york">
                  Weeks 2–3 ★
                </p>
                <p className="mt-0.5 text-xs font-extrabold text-emerald-dark">
                  £1,140 Lump Sum
                </p>
                <p className="mt-0.5 text-[11px] text-slate-700">
                  Full term stipend lands in one transfer!
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-2.5">
                <p className="text-[11px] font-extrabold uppercase text-slate-500">
                  Weeks 4–17
                </p>
                <p className="mt-0.5 text-xs font-bold text-ink">£67/wk Budget</p>
                <p className="mt-0.5 text-[11px] text-slate-600">
                  Stretch through May 31 end of benefits
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-start gap-2.5 rounded-xl bg-mist p-3.5 text-sm text-slate-700">
          <Wallet className="mt-0.5 h-5 w-5 shrink-0 text-brass-luggage" />
          <p>
            <strong>Action Reminder:</strong> Pack a no-foreign-fee US debit/credit card to
            cover groceries &amp; meals during <strong>Weeks 1–3</strong> until the{' '}
            <strong>£1,140 GBP lump sum</strong> deposits into your newly opened UK bank
            account.
          </p>
        </div>
      </section>

      {/* CAMPUS MAP */}
      <InteractiveMap mode="campus" />

      {/* WATHEN IV INTERACTIVE MOVE-IN CHECKLIST */}
      <section className="editorial-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-emerald-york">
              Saved Automatically on Your iPhone
            </p>
            <h2 className="font-display text-xl font-bold text-ink">
              Wathen IV&apos;s Move-In Checklist
            </h2>
          </div>
          <span className="rounded-full bg-emerald-york px-3 py-1 text-xs font-extrabold text-white">
            {completedCount}/{WATHEN_CHECKLIST.length} Ready ({pct}%)
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-emerald-york transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="mt-4 space-y-2.5">
          {WATHEN_CHECKLIST.map((item) => {
            const done = Boolean(selections.wathenChecklist[item.id]);
            return (
              <div
                key={item.id}
                className={`flex items-start gap-3 rounded-xl border p-3.5 transition ${
                  done
                    ? 'border-emerald-york/30 bg-emerald-light/35'
                    : item.critical
                    ? 'border-crimson-rail/25 bg-white'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={done}
                  onClick={() => onToggleWathenItem(item.id)}
                  className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 transition ${
                    done
                      ? 'border-emerald-york bg-emerald-york text-white'
                      : 'border-slate-300 bg-mist text-transparent hover:border-emerald-york'
                  }`}
                  aria-label={`Mark ${item.title} complete`}
                >
                  <Check className="h-5 w-5 stroke-[2.8]" />
                </button>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3
                      className={`text-sm font-extrabold text-ink ${
                        done ? 'line-through opacity-60' : ''
                      }`}
                    >
                      {item.title}
                    </h3>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase ${
                        item.critical && !done
                          ? 'bg-crimson-light text-crimson-rail'
                          : 'bg-mist text-slate-600'
                      }`}
                    >
                      {item.timing}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.detail}</p>
                  {item.linkUrl && (
                    <a
                      href={item.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex min-h-[38px] items-center gap-1 rounded-lg bg-mist px-3 py-1.5 text-xs font-bold text-emerald-york hover:bg-emerald-light"
                    >
                      <span>{item.linkLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
