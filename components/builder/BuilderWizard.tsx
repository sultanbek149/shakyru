"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft, ArrowRight, Check, Loader2, Star, Image as ImageIcon,
} from "lucide-react";
import SafeImage from "@/components/SafeImage";
import InvitationView from "@/components/invite/InvitationView";
import { categories, categoryTitle, categoryBySlug } from "@/lib/categories";
import { templates, templateById, templatesByCategory } from "@/lib/templates";
import { themeList } from "@/lib/themes";
import { songs, moodLabel } from "@/lib/songs";
import { u, photoPool } from "@/lib/images";
import { formatPrice } from "@/lib/format";
import type { CategorySlug, Invitation, ThemeKey } from "@/lib/types";

const BASE = 3900;
const NAME_PRICE = 2000;

const ALL_PHOTOS = [
  ...photoPool.wedding, ...photoPool.flowers, ...photoPool.banquet,
  ...photoPool.baby, ...photoPool.party,
].map((id) => u(id, 800));

const STEPS = ["Той түрі", "Үлгі", "Мәліметтер", "Қарау", "Тапсырыс"];

export default function BuilderWizard() {
  const router = useRouter();
  const sp = useSearchParams();

  const initTemplate = sp.get("template");
  const initCategory = sp.get("category") as CategorySlug | null;
  const startTpl = initTemplate ? templateById(initTemplate) : undefined;

  const [step, setStep] = useState(startTpl ? 2 : initCategory ? 1 : 0);
  const [category, setCategory] = useState<CategorySlug>(
    startTpl?.category ?? initCategory ?? "uilenu",
  );
  const [templateId, setTemplateId] = useState<string>(startTpl?.id ?? "");
  const [theme, setTheme] = useState<ThemeKey>(
    startTpl?.theme ?? categoryBySlug(category)?.defaultTheme ?? "emerald",
  );

  const [honoreeNames, setHonoreeNames] = useState("");
  const [eventTitle, setEventTitle] = useState(categoryTitle(category));
  const [hostNames, setHostNames] = useState("");
  const [greeting, setGreeting] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("18:00");
  const [venueName, setVenueName] = useState("");
  const [address, setAddress] = useState("");
  const [phones, setPhones] = useState("");
  const [songId, setSongId] = useState<string>("");
  const [addGuestNames, setAddGuestNames] = useState(false);
  const [photos, setPhotos] = useState<string[]>(
    startTpl ? [startTpl.previewImg] : [],
  );

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const total = BASE + (addGuestNames ? NAME_PRICE : 0);

  const draft: Invitation = useMemo(
    () => ({
      id: "preview", slug: "preview", templateId, theme, category,
      eventTitle, hostNames,
      honoreeNames: honoreeNames || "Есімдеріңіз",
      greeting: greeting || "Біздің қуанышты сәтімізді бөлісуге шақырамыз!",
      date: date || new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10),
      time, venueName: venueName || "Мерекелік мейрамхана",
      address, mapUrl: "",
      phones: phones.split(",").map((p) => p.trim()).filter(Boolean),
      photos: photos.length ? photos : [u(photoPool.wedding[0], 800)],
      songId: songId || null, addGuestNames,
      createdAt: new Date().toISOString(), status: "new",
    }),
    [templateId, theme, category, eventTitle, hostNames, honoreeNames, greeting,
     date, time, venueName, address, phones, photos, songId, addGuestNames],
  );

  function chooseCategory(slug: CategorySlug) {
    setCategory(slug);
    setEventTitle(categoryTitle(slug));
    setTheme(categoryBySlug(slug)?.defaultTheme ?? "emerald");
    setTemplateId("");
    setStep(1);
  }

  function chooseTemplate(id: string) {
    const t = templateById(id);
    if (!t) return;
    setTemplateId(id);
    setTheme(t.theme);
    setPhotos((p) => (p.length ? p : [t.previewImg]));
    setStep(2);
  }

  function togglePhoto(src: string) {
    setPhotos((p) =>
      p.includes(src) ? p.filter((x) => x !== src) : [...p, src],
    );
  }

  const canDetails = honoreeNames.trim() && date;

  async function submit() {
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          templateId, theme, category, eventTitle, hostNames, honoreeNames,
          greeting, date, time, venueName, address,
          phones: phones.split(",").map((p) => p.trim()).filter(Boolean),
          photos: draft.photos, songId: songId || null, addGuestNames,
          customerName, customerPhone,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Қате шықты");
        setSubmitting(false);
        return;
      }
      router.push(`/s/${data.slug}`);
    } catch {
      setError("Желі қатесі. Қайталап көріңіз.");
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-10">
      {/* Stepper */}
      <ol className="mb-10 flex items-center justify-center gap-1 sm:gap-2">
        {STEPS.map((label, i) => (
          <li key={label} className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => i < step && setStep(i)}
              className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold sm:text-sm ${
                i === step
                  ? "bg-emerald text-cream"
                  : i < step
                    ? "bg-gold/20 text-emerald"
                    : "bg-sand text-muted"
              }`}
            >
              <span className="grid h-5 w-5 place-items-center rounded-full bg-white/30 text-[11px]">
                {i < step ? <Check size={12} /> : i + 1}
              </span>
              <span className="hidden sm:inline">{label}</span>
            </button>
            {i < STEPS.length - 1 && <span className="h-px w-3 bg-gold/30 sm:w-6" />}
          </li>
        ))}
      </ol>

      {/* Step 0 — category */}
      {step === 0 && (
        <Panel title="Той түрін таңдаңыз">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {categories.map((c) => (
              <button
                key={c.slug}
                onClick={() => chooseCategory(c.slug)}
                className={`overflow-hidden rounded-2xl border bg-white text-left shadow-soft transition-transform hover:-translate-y-1 ${
                  category === c.slug ? "border-gold ring-2 ring-gold/40" : "border-gold/15"
                }`}
              >
                <div className="relative h-28">
                  <SafeImage src={c.image} alt={c.title} fill className="object-cover" fallbackLabel={c.title} />
                  <span className="absolute left-2 top-2 text-xl">{c.emoji}</span>
                </div>
                <div className="p-3">
                  <p className="font-display font-semibold text-ink">{c.title}</p>
                  <p className="text-xs text-muted">{c.subtitle}</p>
                </div>
              </button>
            ))}
          </div>
        </Panel>
      )}

      {/* Step 1 — template */}
      {step === 1 && (
        <Panel title={`«${categoryTitle(category)}» үшін үлгі`}>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {(templatesByCategory(category).length
              ? templatesByCategory(category)
              : templates
            ).map((t) => (
              <button
                key={t.id}
                onClick={() => chooseTemplate(t.id)}
                className={`group overflow-hidden rounded-2xl border bg-white text-left shadow-soft transition-transform hover:-translate-y-1 ${
                  templateId === t.id ? "border-gold ring-2 ring-gold/40" : "border-gold/15"
                }`}
              >
                <div className="relative h-44">
                  <SafeImage src={t.previewImg} alt={t.title} fill className="object-cover" fallbackLabel={t.code} />
                  <span className="absolute left-2 top-2 rounded-full bg-emerald/90 px-2 py-0.5 text-[11px] font-semibold text-cream">{t.code}</span>
                  {t.popular && (
                    <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-gold px-2 py-0.5 text-[11px] font-bold text-emerald-deep">
                      <Star size={10} /> Танымал
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between p-3">
                  <span className="font-display font-semibold text-ink">{t.title}</span>
                  <span className="text-sm font-bold text-emerald">{formatPrice(t.price)}</span>
                </div>
              </button>
            ))}
          </div>
          <NavRow onBack={() => setStep(0)} onNext={templateId ? () => setStep(2) : undefined} />
        </Panel>
      )}

      {/* Step 2 — details */}
      {step === 2 && (
        <Panel title="Той мәліметтерін толтырыңыз">
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Той иелерінің есімдері *" hint="Мысалы: Асель & Арман">
              <input className={inputCls} value={honoreeNames} onChange={(e) => setHonoreeNames(e.target.value)} placeholder="Асель & Арман" />
            </Field>
            <Field label="Той атауы">
              <input className={inputCls} value={eventTitle} onChange={(e) => setEventTitle(e.target.value)} />
            </Field>
            <Field label="Шақырушылар" hint="Ата-аналар немесе отбасы">
              <input className={inputCls} value={hostNames} onChange={(e) => setHostNames(e.target.value)} placeholder="Құдайберген & Сәуле отбасы" />
            </Field>
            <Field label="Телефондар" hint="Үтірмен бөліңіз">
              <input className={inputCls} value={phones} onChange={(e) => setPhones(e.target.value)} placeholder="+7 701 ..., +7 705 ..." />
            </Field>
            <Field label="Той күні *">
              <input type="date" className={inputCls} value={date} onChange={(e) => setDate(e.target.value)} />
            </Field>
            <Field label="Басталу уақыты">
              <input type="time" className={inputCls} value={time} onChange={(e) => setTime(e.target.value)} />
            </Field>
            <Field label="Мейрамхана">
              <input className={inputCls} value={venueName} onChange={(e) => setVenueName(e.target.value)} placeholder="«Алтын Орда» мейрамханасы" />
            </Field>
            <Field label="Мекенжай">
              <input className={inputCls} value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Алматы қ., Абай даңғ. 10" />
            </Field>
            <Field label="Тілек / өлең сөзі" full>
              <textarea rows={3} className={inputCls} value={greeting} onChange={(e) => setGreeting(e.target.value)} placeholder="Қуанышымызды бірге бөлісуге шақырамыз!" />
            </Field>

            <Field label="Фондық ән">
              <select className={inputCls} value={songId} onChange={(e) => setSongId(e.target.value)}>
                <option value="">Ән таңдамау</option>
                {songs.map((s) => (
                  <option key={s.id} value={s.id}>{s.title} — {s.artist} ({moodLabel[s.mood]})</option>
                ))}
              </select>
            </Field>
            <Field label="Дизайн түсі">
              <div className="flex flex-wrap gap-2 pt-1">
                {themeList.map((t) => (
                  <button
                    key={t.key}
                    onClick={() => setTheme(t.key)}
                    title={t.name}
                    className={`h-9 w-9 rounded-full border-2 ${theme === t.key ? "border-emerald" : "border-transparent"}`}
                    style={{ background: t.swatch }}
                  />
                ))}
              </div>
            </Field>
          </div>

          {/* photos */}
          <div className="mt-6">
            <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink">
              <ImageIcon size={16} className="text-gold" /> Суреттер ({photos.length})
            </p>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {ALL_PHOTOS.map((src) => {
                const on = photos.includes(src);
                return (
                  <button
                    key={src}
                    onClick={() => togglePhoto(src)}
                    className={`relative aspect-square overflow-hidden rounded-xl border-2 ${on ? "border-gold" : "border-transparent"}`}
                  >
                    <SafeImage src={src} alt="Сурет" fill className="object-cover" />
                    {on && (
                      <span className="absolute right-1 top-1 grid h-5 w-5 place-items-center rounded-full bg-gold text-emerald-deep">
                        <Check size={12} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* personalization */}
          <label className="mt-6 flex cursor-pointer items-center justify-between rounded-2xl border border-gold/20 bg-sand/50 p-4">
            <span>
              <span className="font-semibold text-ink">Атаулы шақыру</span>
              <span className="block text-xs text-muted">Әр қонаққа есімімен — +2 000 ₸</span>
            </span>
            <input type="checkbox" checked={addGuestNames} onChange={(e) => setAddGuestNames(e.target.checked)} className="h-5 w-5 accent-emerald" />
          </label>

          <NavRow onBack={() => setStep(1)} onNext={canDetails ? () => setStep(3) : undefined} nextLabel="Алдын ала қарау" />
        </Panel>
      )}

      {/* Step 3 — preview */}
      {step === 3 && (
        <div>
          <h2 className="mb-2 text-center font-display text-2xl font-bold text-ink">Алдын ала қарау</h2>
          <p className="mb-6 text-center text-sm text-muted">Шақыруыңыз осылай көрінеді</p>
          <div className="overflow-hidden rounded-3xl border border-gold/20 shadow-card">
            <InvitationView invitation={draft} preview />
          </div>
          <NavRow onBack={() => setStep(2)} onNext={() => setStep(4)} nextLabel="Тапсырысты рәсімдеу" />
        </div>
      )}

      {/* Step 4 — confirm */}
      {step === 4 && (
        <Panel title="Тапсырысты растау">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4">
              <Field label="Атыңыз *">
                <input className={inputCls} value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Аты-жөніңіз" />
              </Field>
              <Field label="Байланыс телефоны *">
                <input className={inputCls} value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} placeholder="+7 ..." />
              </Field>
              {error && <p className="text-sm font-medium text-rose">{error}</p>}
            </div>

            <div className="rounded-2xl border border-gold/20 bg-sand/40 p-6">
              <h3 className="font-display text-lg font-semibold text-ink">Тапсырыс қорытындысы</h3>
              <dl className="mt-4 space-y-2 text-sm">
                <Row k="Той түрі" v={categoryTitle(category)} />
                <Row k="Үлгі" v={templateById(templateId)?.code ?? "—"} />
                <Row k="Той иелері" v={honoreeNames || "—"} />
                <Row k="Күні" v={date || "—"} />
                <Row k="Негізгі шақыру" v={formatPrice(BASE)} />
                {addGuestNames && <Row k="Атаулы қосымша" v={formatPrice(NAME_PRICE)} />}
              </dl>
              <div className="mt-4 flex items-center justify-between border-t border-gold/20 pt-4">
                <span className="font-semibold text-ink">Барлығы</span>
                <span className="font-display text-2xl font-bold text-emerald">{formatPrice(total)}</span>
              </div>
              <button
                onClick={submit}
                disabled={submitting || !customerName.trim() || !customerPhone.trim()}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-emerald px-6 py-3.5 font-semibold text-cream transition-transform hover:-translate-y-0.5 disabled:opacity-40"
              >
                {submitting ? <><Loader2 size={18} className="animate-spin" /> Дайындалуда…</> : <>Шақыруды жасау <ArrowRight size={18} /></>}
              </button>
            </div>
          </div>
          <div className="mt-6">
            <button onClick={() => setStep(3)} className="inline-flex items-center gap-2 text-sm font-semibold text-emerald">
              <ArrowLeft size={16} /> Артқа
            </button>
          </div>
        </Panel>
      )}
    </div>
  );
}

const inputCls =
  "w-full rounded-xl border border-gold/25 bg-white px-4 py-3 text-ink outline-none transition-colors focus:border-emerald";

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-6 text-center font-display text-2xl font-bold text-ink sm:text-3xl">{title}</h2>
      {children}
    </div>
  );
}

function Field({
  label, hint, full, children,
}: {
  label: string; hint?: string; full?: boolean; children: React.ReactNode;
}) {
  return (
    <label className={`block ${full ? "md:col-span-2" : ""}`}>
      <span className="mb-1.5 block text-sm font-semibold text-ink">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}

function NavRow({
  onBack, onNext, nextLabel = "Жалғастыру",
}: {
  onBack: () => void; onNext?: () => void; nextLabel?: string;
}) {
  return (
    <div className="mt-8 flex items-center justify-between">
      <button onClick={onBack} className="inline-flex items-center gap-2 rounded-full border border-emerald/25 px-5 py-2.5 text-sm font-semibold text-emerald hover:border-emerald/50">
        <ArrowLeft size={16} /> Артқа
      </button>
      <button
        onClick={onNext}
        disabled={!onNext}
        className="inline-flex items-center gap-2 rounded-full bg-emerald px-6 py-2.5 text-sm font-semibold text-cream transition-transform hover:-translate-y-0.5 disabled:opacity-40"
      >
        {nextLabel} <ArrowRight size={16} />
      </button>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-muted">{k}</dt>
      <dd className="text-right font-medium text-ink">{v}</dd>
    </div>
  );
}
