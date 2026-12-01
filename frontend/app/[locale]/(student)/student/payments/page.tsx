// Student payments (luxe): balance summary with progress, payment history table.
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CheckCircle2, Info } from "lucide-react";
import { DashPageHeader } from "@/components/features/student/DashPageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { serverApiGet } from "@/lib/api/server";
import { formatDate, formatPrice } from "@/lib/utils/format";
import { me } from "@/services/student.service";
import type { StudentPayments } from "@/types";

export default async function StudentPaymentsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, data] = await Promise.all([getTranslations("Student"), serverApiGet<StudentPayments>(me.payments)]);
  const { balance, payments } = data;
  const pct = balance.total > 0 ? Math.round((balance.paid / balance.total) * 100) : 0;

  return (
    <div className="mx-auto max-w-5xl space-y-12">
      <DashPageHeader eyebrow={t("payments.eyebrow")} title={t("payments.title")} subtitle={t("payments.subtitle")} />

      <Reveal>
        <section className="relative overflow-hidden rounded-[2rem] bg-night p-10 text-white sm:p-12">
          <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold-400/15 blur-3xl" />
          <div className="grid gap-10 sm:grid-cols-3">
            {[
              { label: t("overview.total"), value: balance.total, accent: false },
              { label: t("overview.paid"), value: balance.paid, accent: false },
              { label: t("overview.outstanding"), value: balance.outstanding, accent: true },
            ].map((x) => (
              <div key={x.label}>
                <p className="text-xs uppercase tracking-[0.25em] text-white/50">{x.label}</p>
                <p className={`mt-2 font-display text-5xl font-medium ${x.accent ? "text-gold-200" : "text-white"}`}>{formatPrice(x.value, locale)}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-gradient-to-r from-gold-300 to-gold-500 animate-[grow_1.4s_ease-out_both]" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-4 flex items-center gap-2 font-display text-lg italic text-white/70">
            {balance.outstanding <= 0 ? (
              <>
                <CheckCircle2 className="h-5 w-5 text-gold-300" aria-hidden />
                {t("payments.settled")}
              </>
            ) : (
              t("payments.paidPercent", { percent: pct })
            )}
          </p>
        </section>
      </Reveal>

      <section>
        <h2 className="font-display text-3xl font-medium text-night">{t("payments.history")}</h2>
        {payments.length === 0 ? (
          <p className="mt-6 font-display text-xl italic text-ink-soft">{t("payments.empty")}</p>
        ) : (
          <div className="mt-6 overflow-hidden rounded-2xl border border-ivory-200 bg-white">
            <table className="w-full text-left">
              <thead className="border-b border-ivory-200 bg-ivory/60 text-[11px] uppercase tracking-[0.22em] text-gold-600">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">{t("payments.date")}</th>
                  <th scope="col" className="px-6 py-4 font-semibold">{t("payments.method")}</th>
                  <th scope="col" className="hidden px-6 py-4 font-semibold sm:table-cell">{t("payments.reference")}</th>
                  <th scope="col" className="px-6 py-4 text-right font-semibold">{t("payments.amount")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ivory-200">
                {payments.map((p) => (
                  <tr key={p.id} className="transition-colors hover:bg-ivory/40">
                    <td className="px-6 py-5 text-night">{formatDate(p.paidAt, locale)}</td>
                    <td className="px-6 py-5 text-ink-muted">
                      {t(`payments.methods.${p.method}`)}
                      {p.status !== "Completed" && <span className="ml-2 text-xs text-rose-600">({t(`payments.statuses.${p.status}`)})</span>}
                    </td>
                    <td className="hidden px-6 py-5 font-mono text-sm text-ink-soft sm:table-cell">{p.reference ?? "—"}</td>
                    <td className="px-6 py-5 text-right font-display text-xl text-night">{formatPrice(p.amount, locale)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="mt-6 flex items-center gap-2 text-sm text-ink-soft">
          <Info className="h-4 w-4 text-gold-500" aria-hidden />
          {t("payments.howToPay")}
        </p>
      </section>
    </div>
  );
}
