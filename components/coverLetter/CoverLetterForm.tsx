"use client";

import { useId, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, Loader2, Plus, Sparkles, Trash2, Wand2 } from "lucide-react";
import { useResumeStore } from "@/store/resumeStore";
import { useCoverLetterStore } from "@/store/coverLetterStore";
import { Field } from "@/components/ui/Field";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { CharCount } from "@/components/ui/CharCount";
import { ACCENT_COLORS } from "@/templates/shared/colorPalette";
import { PAPER_SIZES } from "@/lib/paperSize";
import {
  COVER_LETTER_DESIGNS,
  MAX_PARAGRAPHS,
  defaultGreeting,
  letterDate,
  newParagraphId,
  type CoverLetter,
} from "@/lib/schema/coverLetter";
import { REWRITE_PRESETS } from "@/lib/ai/coverLetter";
import type { Contact } from "@/lib/schema/resume";
import { draftCoverLetter, rewriteParagraph } from "./coverLetterAi";
import { useLetterLook } from "./useLetterLook";

function Section({ title, hint, children, defaultOpen = true }: { title: string; hint?: string; children: ReactNode; defaultOpen?: boolean }) {
  return (
    <details open={defaultOpen} className="group border-b border-line">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 marker:hidden hover:bg-hover">
        <span>
          <span className="block font-display text-sm font-semibold text-ink">{title}</span>
          {hint ? <span className="mt-0.5 block text-xs text-muted">{hint}</span> : null}
        </span>
        <span aria-hidden className="text-muted transition-transform group-open:rotate-180">⌄</span>
      </summary>
      <div className="flex flex-col gap-4 px-5 pb-5">{children}</div>
    </details>
  );
}

function AiError({ message, outOfCredits }: { message: string; outOfCredits: boolean }) {
  return (
    <p role="alert" className="text-xs leading-5 text-red-600">
      {message}{" "}
      {outOfCredits ? (
        <Link href="/pricing" className="font-semibold underline">
          See credit packs
        </Link>
      ) : null}
    </p>
  );
}

function useLetterField() {
  const updateLetter = useCoverLetterStore((s) => s.updateLetter);
  return <K extends keyof CoverLetter>(key: K, value: CoverLetter[K]) =>
    updateLetter((draft) => ({ ...draft, [key]: value }));
}

/* ── The job + AI draft ───────────────────────────────────────────────── */

function JobSection() {
  const letter = useCoverLetterStore((s) => s.letter);
  const replaceLetter = useCoverLetterStore((s) => s.replaceLetter);
  const set = useLetterField();
  const [instruction, setInstruction] = useState("");
  const [busy, setBusy] = useState(false);
  const countId = useId();
  const [result, setResult] = useState<{ note?: string; error?: string; outOfCredits?: boolean } | null>(null);
  const hasText = letter.paragraphs.some((p) => p.text.trim());

  async function draft() {
    setBusy(true);
    setResult(null);
    const res = await draftCoverLetter(instruction);
    setBusy(false);
    if (!res.ok) {
      setResult({ error: res.error, outOfCredits: res.outOfCredits });
      return;
    }
    const current = useCoverLetterStore.getState().letter;
    replaceLetter({ ...current, paragraphs: res.data.paragraphs.map((text) => ({ id: newParagraphId(), text })) });
    setResult({ note: res.data.explanation });
  }

  return (
    <Section title="The job" hint="What you're applying for. The AI uses this to tailor your letter.">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Job title">
          <Input value={letter.jobTitle} maxLength={160} placeholder="e.g. Product Designer" onChange={(e) => set("jobTitle", e.target.value)} />
        </Field>
        <Field label="Company">
          <Input value={letter.company} maxLength={160} placeholder="e.g. Acme Labs" onChange={(e) => set("company", e.target.value)} />
        </Field>
      </div>
      <Field label="Job description (optional, never printed)">
        <Textarea
          rows={5}
          maxLength={8000}
          value={letter.jobDescription}
          aria-describedby={countId}
          placeholder="Paste the job ad for a letter that speaks to it."
          onChange={(e) => set("jobDescription", e.target.value)}
        />
        <CharCount id={countId} length={letter.jobDescription.length} max={8000} />
      </Field>

      <div className="rounded-lg border border-line bg-blush/40 p-4 dark:bg-white/5">
        <p className="flex items-center gap-1.5 font-display text-sm font-semibold text-ink">
          <Sparkles aria-hidden className="h-4 w-4 text-accent-ink" /> Write it with AI
        </p>
        <p className="mt-1 text-xs leading-5 text-muted">
          Drafts the letter from your resume{letter.jobDescription.trim() ? " and this job" : ""}, using only facts in your resume.
          {hasText ? " Replaces the paragraphs below; Undo brings them back." : ""}
        </p>
        <Input
          className="mt-3"
          value={instruction}
          maxLength={300}
          placeholder="Anything to emphasise? (optional)"
          onChange={(e) => setInstruction(e.target.value)}
          aria-label="Anything to emphasise"
        />
        <button
          type="button"
          onClick={draft}
          disabled={busy}
          className="mt-3 inline-flex items-center gap-2 rounded-md bg-plum px-3.5 py-2 font-display text-sm font-semibold text-on-plum transition-colors hover:bg-plum-hover disabled:opacity-60"
        >
          {busy ? <Loader2 aria-hidden className="h-4 w-4 animate-spin" /> : <Wand2 aria-hidden className="h-4 w-4" />}
          {busy ? "Writing…" : hasText ? "Rewrite my letter (1 credit)" : "Write my letter (1 credit)"}
        </button>
        <div aria-live="polite" className="mt-2">
          {result?.note ? <p className="text-xs leading-5 text-emerald-700 dark:text-emerald-400">{result.note}</p> : null}
          {result?.error ? <AiError message={result.error} outOfCredits={!!result.outOfCredits} /> : null}
        </div>
      </div>
    </Section>
  );
}

/* ── Recipient ────────────────────────────────────────────────────────── */

function RecipientSection() {
  const letter = useCoverLetterStore((s) => s.letter);
  const set = useLetterField();
  return (
    <Section title="Recipient" hint="Leave the name blank to address the hiring manager.">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name">
          <Input value={letter.recipientName} maxLength={120} placeholder="Hiring Manager" onChange={(e) => set("recipientName", e.target.value)} />
        </Field>
        <Field label="Their job title">
          <Input value={letter.recipientTitle} maxLength={120} placeholder="e.g. Head of Design" onChange={(e) => set("recipientTitle", e.target.value)} />
        </Field>
      </div>
      <Field label="Company address (optional)">
        <Textarea rows={2} maxLength={300} value={letter.companyAddress} onChange={(e) => set("companyAddress", e.target.value)} />
      </Field>
    </Section>
  );
}

/* ── The letter ───────────────────────────────────────────────────────── */

function ParagraphEditor({ index, count }: { index: number; count: number }) {
  const paragraph = useCoverLetterStore((s) => s.letter.paragraphs[index]);
  const updateLetter = useCoverLetterStore((s) => s.updateLetter);
  const replaceLetter = useCoverLetterStore((s) => s.replaceLetter);
  const [aiOpen, setAiOpen] = useState(false);
  const [custom, setCustom] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [result, setResult] = useState<{ note?: string; error?: string; outOfCredits?: boolean } | null>(null);

  if (!paragraph) return null;

  const setParagraphs = (fn: (ps: CoverLetter["paragraphs"]) => CoverLetter["paragraphs"]) =>
    updateLetter((d) => ({ ...d, paragraphs: fn(d.paragraphs) }));

  function move(delta: -1 | 1) {
    replaceLetter({
      ...useCoverLetterStore.getState().letter,
      paragraphs: (() => {
        const ps = [...useCoverLetterStore.getState().letter.paragraphs];
        const [item] = ps.splice(index, 1);
        ps.splice(index + delta, 0, item);
        return ps;
      })(),
    });
  }

  async function rewrite(instruction: string, preset: string) {
    setBusy(preset);
    setResult(null);
    const res = await rewriteParagraph(paragraph.text, instruction, preset);
    setBusy(null);
    if (!res.ok) {
      setResult({ error: res.error, outOfCredits: res.outOfCredits });
      return;
    }
    const current = useCoverLetterStore.getState().letter;
    replaceLetter({
      ...current,
      paragraphs: current.paragraphs.map((p) => (p.id === paragraph.id ? { ...p, text: res.data.text } : p)),
    });
    setResult({ note: `${res.data.explanation} Undo restores the previous version.` });
  }

  const btn = "inline-flex h-7 w-7 items-center justify-center rounded-md text-muted hover:bg-hover hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent";

  return (
    <div className="rounded-lg border border-line p-3">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-medium text-muted">Paragraph {index + 1}</span>
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            className={`${btn} w-auto gap-1 px-2 text-xs font-medium`}
            aria-expanded={aiOpen}
            onClick={() => setAiOpen((o) => !o)}
            disabled={!paragraph.text.trim()}
            title={paragraph.text.trim() ? "Improve this paragraph with AI" : "Write something first"}
          >
            <Sparkles aria-hidden className="h-3.5 w-3.5" /> Improve
          </button>
          <button type="button" className={btn} onClick={() => move(-1)} disabled={index === 0} aria-label={`Move paragraph ${index + 1} up`}>
            <ArrowUp aria-hidden className="h-3.5 w-3.5" />
          </button>
          <button type="button" className={btn} onClick={() => move(1)} disabled={index === count - 1} aria-label={`Move paragraph ${index + 1} down`}>
            <ArrowDown aria-hidden className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            className={btn}
            onClick={() => replaceLetter({ ...useCoverLetterStore.getState().letter, paragraphs: useCoverLetterStore.getState().letter.paragraphs.filter((p) => p.id !== paragraph.id) })}
            disabled={count === 1}
            aria-label={`Delete paragraph ${index + 1}`}
          >
            <Trash2 aria-hidden className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      <Textarea
        rows={5}
        maxLength={1500}
        value={paragraph.text}
        aria-label={`Paragraph ${index + 1}`}
        placeholder={index === 0 ? "Open with the role you're applying for and why you're a strong fit." : ""}
        onChange={(e) => setParagraphs((ps) => ps.map((p) => (p.id === paragraph.id ? { ...p, text: e.target.value } : p)))}
      />
      {aiOpen ? (
        <div className="mt-3 flex flex-col gap-2">
          <div className="flex flex-wrap gap-1.5">
            {REWRITE_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                disabled={busy !== null}
                onClick={() => rewrite(p.instruction, p.id)}
                className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1 text-xs font-medium text-ink hover:border-rose disabled:opacity-50"
              >
                {busy === p.id ? <Loader2 aria-hidden className="h-3 w-3 animate-spin" /> : null}
                {p.label}
              </button>
            ))}
          </div>
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (custom.trim()) void rewrite(custom.trim(), "custom");
            }}
          >
            <Input value={custom} maxLength={300} placeholder="Or say how to change it…" onChange={(e) => setCustom(e.target.value)} aria-label="Custom rewrite instruction" />
            <button type="submit" disabled={busy !== null || !custom.trim()} className="shrink-0 rounded-md border border-line px-3 text-xs font-semibold text-ink hover:bg-hover disabled:opacity-50">
              {busy === "custom" ? "…" : "Go"}
            </button>
          </form>
          <p className="text-[11px] text-muted">Each change uses 1 credit.</p>
          <div aria-live="polite">
            {result?.note ? <p className="text-xs leading-5 text-emerald-700 dark:text-emerald-400">{result.note}</p> : null}
            {result?.error ? <AiError message={result.error} outOfCredits={!!result.outOfCredits} /> : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function LetterSection() {
  const letter = useCoverLetterStore((s) => s.letter);
  const updateLetter = useCoverLetterStore((s) => s.updateLetter);
  const set = useLetterField();
  const fullName = useResumeStore((s) => s.resume.contact.fullName);
  const count = letter.paragraphs.length;

  return (
    <Section title="Letter">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Date">
          <Input value={letter.date} maxLength={60} placeholder={`${letterDate()} (today)`} onChange={(e) => set("date", e.target.value)} />
        </Field>
        <Field label="Greeting">
          <Input value={letter.greeting} maxLength={160} placeholder={defaultGreeting(letter)} onChange={(e) => set("greeting", e.target.value)} />
        </Field>
      </div>
      {letter.paragraphs.map((p, i) => (
        <ParagraphEditor key={p.id} index={i} count={count} />
      ))}
      <button
        type="button"
        disabled={count >= MAX_PARAGRAPHS}
        onClick={() => updateLetter((d) => ({ ...d, paragraphs: [...d.paragraphs, { id: newParagraphId(), text: "" }] }))}
        className="inline-flex items-center gap-1.5 self-start rounded-md border border-dashed border-line px-3 py-1.5 text-sm font-medium text-ink hover:bg-hover disabled:opacity-50"
      >
        <Plus aria-hidden className="h-4 w-4" /> Add paragraph
      </button>
      <Field label="Sign-off">
        <Input value={letter.closing} maxLength={60} placeholder="Sincerely," onChange={(e) => set("closing", e.target.value)} />
      </Field>
      <p className="-mt-2 text-xs text-muted">Signed with your name{fullName.trim() ? `, ${fullName.trim()}` : ""}.</p>
    </Section>
  );
}

/* ── Your details (shared with the resume) ────────────────────────────── */

const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

function DetailsSection() {
  const contact = useResumeStore((s) => s.resume.contact);
  const updateResume = useResumeStore((s) => s.updateResume);
  const set = <K extends keyof Contact>(key: K, value: Contact[K]) =>
    updateResume((d) => ({ ...d, contact: { ...d.contact, [key]: value } }));
  const emailError = contact.email && !isValidEmail(contact.email) ? "Enter a valid email address." : null;

  return (
    <Section title="Your details" hint="Shared with your resume: changes here update it too.">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name">
          <Input value={contact.fullName} maxLength={120} onChange={(e) => set("fullName", e.target.value)} />
        </Field>
        <Field label="Headline">
          <Input value={contact.headline ?? ""} maxLength={160} placeholder="e.g. Senior Product Designer" onChange={(e) => set("headline", e.target.value)} />
        </Field>
        <Field label="Email">
          <Input type="email" value={contact.email ?? ""} invalid={!!emailError} onChange={(e) => set("email", e.target.value)} />
          {emailError ? <span className="text-xs text-red-600">{emailError}</span> : null}
        </Field>
        <Field label="Phone">
          <Input type="tel" value={contact.phone ?? ""} maxLength={40} onChange={(e) => set("phone", e.target.value)} />
        </Field>
        <Field label="Location">
          <Input value={contact.location ?? ""} maxLength={120} onChange={(e) => set("location", e.target.value)} />
        </Field>
      </div>
      <p className="text-xs text-muted">
        LinkedIn and website links come from your resume too.{" "}
        <Link href="/build?section=contact" className="font-medium text-accent-ink underline">
          Edit them in the resume editor
        </Link>
      </p>
    </Section>
  );
}

/* ── Design ───────────────────────────────────────────────────────────── */

function DesignSection() {
  const { design, matchesResume } = useLetterLook();
  const accentChoice = useCoverLetterStore((s) => s.accentColor);
  const setDesignId = useCoverLetterStore((s) => s.setDesignId);
  const setAccentColor = useCoverLetterStore((s) => s.setAccentColor);
  const paperSize = useResumeStore((s) => s.paperSize);
  const setPaperSize = useResumeStore((s) => s.setPaperSize);

  return (
    <Section title="Design" hint={matchesResume ? "Matching your resume's style and colour." : undefined}>
      <div role="radiogroup" aria-label="Letter design" className="grid grid-cols-2 gap-2">
        {COVER_LETTER_DESIGNS.map((d) => (
          <button
            key={d.id}
            type="button"
            role="radio"
            aria-checked={design === d.id}
            onClick={() => setDesignId(d.id)}
            className={`rounded-lg border p-3 text-left transition-colors ${
              design === d.id ? "border-plum bg-blush/50 dark:bg-white/10" : "border-line hover:bg-hover"
            }`}
          >
            <span className="block font-display text-sm font-semibold text-ink">{d.name}</span>
            <span className="mt-0.5 block text-xs leading-4 text-muted">{d.description}</span>
          </button>
        ))}
      </div>

      <div>
        <span className="text-xs font-medium text-muted">Accent colour</span>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setAccentColor(null)}
            aria-label="Same colour as my resume"
            title="Same colour as my resume"
            aria-pressed={accentChoice === null}
            className={`h-6 w-6 rounded-full border-2 bg-white bg-[linear-gradient(135deg,transparent_47%,#d4d4d8_47%,#d4d4d8_53%,transparent_53%)] ${
              accentChoice === null ? "border-ink" : "border-zinc-300"
            }`}
          />
          {ACCENT_COLORS.map((c) => (
            <button
              key={c.value}
              type="button"
              onClick={() => setAccentColor(c.value)}
              aria-label={c.name}
              title={c.name}
              aria-pressed={accentChoice === c.value}
              style={{ backgroundColor: c.value }}
              className={`h-6 w-6 rounded-full border-2 ${accentChoice === c.value ? "border-ink" : "border-transparent"}`}
            />
          ))}
        </div>
      </div>

      <fieldset>
        <legend className="text-xs font-medium text-muted">Paper size (shared with your resume)</legend>
        <div className="mt-1 flex flex-wrap gap-4">
          {PAPER_SIZES.map((p) => (
            <label key={p.id} className="flex cursor-pointer items-center gap-2 text-sm text-ink">
              <input type="radio" name="letter-paper-size" checked={paperSize === p.id} onChange={() => setPaperSize(p.id)} className="accent-[var(--plum)]" />
              {p.label}
            </label>
          ))}
        </div>
      </fieldset>

      {!matchesResume ? (
        <button
          type="button"
          onClick={() => {
            setDesignId(null);
            setAccentColor(null);
          }}
          className="self-start text-sm font-medium text-accent-ink underline"
        >
          Match my resume again
        </button>
      ) : null}
    </Section>
  );
}

export function CoverLetterForm() {
  return (
    <div>
      <JobSection />
      <LetterSection />
      <RecipientSection />
      <DetailsSection />
      <DesignSection />
    </div>
  );
}
