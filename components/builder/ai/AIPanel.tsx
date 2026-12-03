"use client";

import { useEffect, useRef, useState } from "react";
import { PENDING_AI_INSTRUCTION_KEY } from "@/components/ats/AtsReportView";
import { useResumeStore } from "@/store/resumeStore";
import { useAIPanelStore } from "@/store/aiPanelStore";
import { applyRefineUpdates } from "@/lib/ai/refine";
import { AITurn } from "./AITurn";
import { TailorToJobForm } from "./TailorToJobForm";
import { Textarea } from "@/components/ui/Textarea";
import { CreditsBadge } from "@/components/billing/CreditsBadge";
import { track } from "@/lib/analytics";
import { QUICK_ACTIONS } from "@/lib/ai/quickActions";

export function AIPanel() {
  const resume = useResumeStore((s) => s.resume);
  const updateResume = useResumeStore((s) => s.updateResume);
  const snapshotBeforeChange = useResumeStore((s) => s.snapshotBeforeChange);

  const turns = useAIPanelStore((s) => s.turns);
  const hasHydrated = useAIPanelStore((s) => s.hasHydrated);
  const addPendingTurn = useAIPanelStore((s) => s.addPendingTurn);
  const resolveTurn = useAIPanelStore((s) => s.resolveTurn);
  const failTurn = useAIPanelStore((s) => s.failTurn);
  const markAccepted = useAIPanelStore((s) => s.markAccepted);
  const markRejected = useAIPanelStore((s) => s.markRejected);

  const [instruction, setInstruction] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [creditsVersion, setCreditsVersion] = useState(0);

  async function submitTurn(turnInstruction: string, jobDescription?: string) {
    if (submitting) return;

    setSubmitting(true);
    const id = addPendingTurn(turnInstruction);
    track("ai_request", { kind: jobDescription ? "tailor" : "refine" });

    try {
      const res = await fetch("/api/refine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume, instruction: turnInstruction, jobDescription }),
      });
      const data = await res.json();
      if (res.status === 402) track("ai_limit_reached", { where: "refine" });
      if (!res.ok) throw new Error(data?.error ?? "Request failed");
      resolveTurn(id, data.explanation, data.updates);
    } catch (err) {
      failTurn(id, err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSubmitting(false);
      setCreditsVersion((v) => v + 1);
    }
  }

  const submitTurnRef = useRef(submitTurn);
  useEffect(() => {
    submitTurnRef.current = submitTurn;
  });

  // An "AI fix" clicked in the ATS report arrives here as a pending
  // instruction and runs once. It's removed from storage *before* sending,
  // so a remount (or React's dev double-effect) can't spend a second credit.
  const ranPending = useRef(false);
  useEffect(() => {
    if (!hasHydrated || ranPending.current) return;
    const pending = sessionStorage.getItem(PENDING_AI_INSTRUCTION_KEY);
    if (!pending) return;
    ranPending.current = true;
    sessionStorage.removeItem(PENDING_AI_INSTRUCTION_KEY);
    // Next tick, so the request starts outside the effect body. Not
    // cancelled on cleanup: the ref already guarantees it runs exactly once.
    setTimeout(() => void submitTurn(pending), 0);
    // submitTurn is recreated each render; we only want this on hydration.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasHydrated]);

  // When the panel is already on screen (wide layouts), a later "Fix with
  // AI" click can't rely on the mount effect above — pick it up from the
  // open-section event instead. Removing the key first keeps it one-shot.
  useEffect(() => {
    const onOpen = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== "ai") return;
      const pending = sessionStorage.getItem(PENDING_AI_INSTRUCTION_KEY);
      if (!pending) return;
      sessionStorage.removeItem(PENDING_AI_INSTRUCTION_KEY);
      void submitTurnRef.current(pending);
    };
    window.addEventListener("builder:open-section", onOpen);
    return () => window.removeEventListener("builder:open-section", onOpen);
  }, []);

  function handleSubmit() {
    const trimmed = instruction.trim();
    if (!trimmed) return;
    setInstruction("");
    submitTurn(trimmed);
  }

  function handleAccept(id: string) {
    const turn = turns.find((t) => t.id === id);
    if (!turn?.updates) return;
    snapshotBeforeChange();
    updateResume((draft) => applyRefineUpdates(draft, turn.updates!));
    markAccepted(id);
    track("ai_accepted");
  }

  if (!hasHydrated) return null;

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex flex-1 flex-col gap-3 overflow-y-auto">
        {turns.length === 0 ? (
          <div className="flex flex-col gap-3">
            <p className="text-sm text-muted">
              Pick a quick action or describe a change. You&apos;ll see the original and the
              suggestion side by side, and nothing changes until you accept it.
            </p>
            <p className="rounded-lg bg-surface-2 p-3 text-xs leading-5 text-muted">
              The assistant only rewords what&apos;s already in your resume. Have real results —
              time saved, revenue, team size? Add them to your bullets first; it will never make
              up numbers.
            </p>
          </div>
        ) : null}
        {turns.map((turn, i) => (
          <AITurn
            key={turn.id}
            turn={turn}
            resumeBeforeTurn={resume}
            canResolve={i === turns.length - 1}
            onAccept={() => handleAccept(turn.id)}
            onReject={() => markRejected(turn.id)}
            onRegenerate={submitting ? undefined : () => submitTurn(turn.instruction)}
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5" aria-label="Quick actions">
        {QUICK_ACTIONS.map((a) => (
          <button
            key={a.id}
            type="button"
            disabled={submitting}
            onClick={() => {
              track("ai_quick_action", { action: a.id });
              submitTurn(a.instruction);
            }}
            title={`${a.label} (1 credit)`}
            className="rounded-md border border-line bg-surface px-2.5 py-1 font-display text-xs font-medium text-ink transition-colors hover:border-rose hover:bg-hover disabled:opacity-50"
          >
            {a.label}
          </button>
        ))}
      </div>
      <CreditsBadge refreshKey={creditsVersion} />
      <TailorToJobForm onSubmit={submitTurn} disabled={submitting} />
      <div className="flex gap-2">
        <Textarea
          rows={2}
          value={instruction}
          onChange={(e) => setInstruction(e.target.value)}
          placeholder="Tell the assistant what to change..."
          aria-label="Instruction for the AI assistant"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSubmit();
            }
          }}
        />
        <button
          type="button"
          onClick={handleSubmit}
          disabled={submitting || !instruction.trim()}
          className="self-end rounded-md bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          {submitting ? "…" : "Send"}
        </button>
      </div>
    </div>
  );
}
