import type { ReactNode } from "react";
import { Page } from "@react-pdf/renderer";
import type { Style } from "@react-pdf/types";

import { DEFAULT_PAPER_SIZE, type PaperSize } from "@/lib/paperSize";

export { DEFAULT_PAPER_SIZE, PAPER_SIZES, isPaperSize, type PaperSize } from "@/lib/paperSize";

// Not React context: API routes bundle React's server build, which has no
// createContext. react-pdf resolves the whole component tree synchronously
// inside pdf() (and so at the start of renderToBuffer), so a value set
// around that call is what every <ResumePage> sees — and JavaScript can't
// interleave another render in the middle of a synchronous call.
let currentPaperSize: PaperSize = DEFAULT_PAPER_SIZE;

/**
 * Run a react-pdf render (`pdf(el)`, `renderToBuffer(el)`) with every page at
 * `size`. Only the synchronous start of `render` is covered, which is where
 * react-pdf builds the page tree.
 */
export function withPaperSize<T>(size: PaperSize, render: () => T): T {
  const previous = currentPaperSize;
  currentPaperSize = size;
  try {
    return render();
  } finally {
    currentPaperSize = previous;
  }
}


/** Every template's page, at the size chosen with withPaperSize. */
export function ResumePage({ style, children }: { style?: Style | Style[]; children?: ReactNode }) {
  const size = currentPaperSize;
  return (
    <Page size={size} style={style}>
      {children}
    </Page>
  );
}
