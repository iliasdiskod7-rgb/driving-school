"use client";
// Cancel button + confirmation dialog (optional reason). Calls the API, then refreshes the server data.
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useRouter } from "@/i18n/navigation";
import { ApiError } from "@/lib/api/client";
import { cancelAppointment } from "@/services/student.service";

export function CancelAppointmentButton({ id, dateLabel }: { id: string; dateLabel: string }) {
  const t = useTranslations("Student.appointments");
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const d = dialog.current;
    const onClose = () => setError(null);
    d?.addEventListener("close", onClose);
    return () => d?.removeEventListener("close", onClose);
  }, []);

  async function confirm() {
    setBusy(true);
    setError(null);
    try {
      await cancelAppointment(id, reason.trim() || undefined);
      dialog.current?.close();
      router.refresh();
    } catch (e) {
      setError(e instanceof ApiError && e.problem?.detail ? e.problem.detail : t("cancelError"));
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted underline decoration-ivory-200 underline-offset-4 transition-colors hover:text-rose-600 hover:decoration-rose-300"
      >
        {t("cancel")}
      </button>
      <dialog
        ref={dialog}
        className="m-auto w-[min(92vw,28rem)] rounded-[1.75rem] border border-ivory-200 bg-white p-0 text-night shadow-2xl backdrop:bg-night/60 backdrop:backdrop-blur-sm open:animate-[fade-in_250ms_ease-out]"
      >
        <div className="p-8">
          <div className="flex items-start justify-between gap-4">
            <h2 className="font-display text-3xl font-medium">{t("cancelTitle")}</h2>
            <button type="button" onClick={() => dialog.current?.close()} className="grid h-9 w-9 place-items-center rounded-full ring-1 ring-ivory-200 hover:ring-gold-400" aria-label={t("keep")}>
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-3 text-ink-muted">{t("cancelText", { date: dateLabel })}</p>
          <label className="mt-6 block">
            <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em]">{t("reason")}</span>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              maxLength={500}
              rows={3}
              className="block w-full resize-none rounded-xl border border-ivory-200 px-4 py-3 focus:border-gold-500 focus:outline-none focus:ring-4 focus:ring-gold-400/15"
            />
          </label>
          {error && (
            <p role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {error}
            </p>
          )}
          <div className="mt-8 flex flex-wrap justify-end gap-3">
            <Button type="button" variant="ghost" onClick={() => dialog.current?.close()}>
              {t("keep")}
            </Button>
            <Button type="button" variant="night" onClick={confirm} disabled={busy}>
              {busy && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
              {busy ? t("cancelling") : t("confirmCancel")}
            </Button>
          </div>
        </div>
      </dialog>
    </>
  );
}
