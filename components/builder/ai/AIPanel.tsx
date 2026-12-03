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
          <p className="text-sm text-zinc-400">
            Ask for changes, e.g. &quot;Make my summary punchier&quot; or &quot;Tailor this for a
            backend role&quot;.
          </p>
        ) : null}
        {turns.map((turn, i) => (
          <AITurn
            key={turn.id}
            turn={turn}
            resumeBeforeTurn={resume}
            canResolve={i === turns.length - 1}
            onAccept={() => handleAccept(turn.id)}
            onReject={() => markRejected(turn.id)}
          />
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
