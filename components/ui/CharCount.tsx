/**
 * "6,200 / 8,000 characters" under a long text box, so a long paste is never
 * cut off unnoticed. Amber near the limit; a message when the limit is
 * reached (the box's maxLength drops anything past it) or exceeded (text set
 * from elsewhere, e.g. a job description handed over from another page).
 *
 * Give the text box aria-describedby={id} so screen readers hear the count.
 */
export function CharCount({ id, length, max }: { id: string; length: number; max: number }) {
  const over = length > max;
  const atLimit = length === max;
  const near = length >= max * 0.9;
  const tone = over ? "text-red-600" : near ? "text-amber-700 dark:text-amber-400" : "text-muted";
  const fmt = (n: number) => n.toLocaleString("en-IN");

  return (
    <span id={id} className={`flex flex-wrap justify-between gap-x-3 text-xs ${tone}`}>
      <span aria-live="polite">
        {over
          ? `Too long: remove ${fmt(length - max)} characters to continue.`
          : atLimit
            ? "Limit reached. Anything past this was cut off, so check the end is there."
            : ""}
      </span>
      <span className="tabular-nums">
        {fmt(length)} / {fmt(max)} characters
      </span>
    </span>
  );
}
