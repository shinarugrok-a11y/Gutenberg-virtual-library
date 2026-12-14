import type { Card } from "@/lib/shelf";
import type { Passage } from "@/lib/ask";

export type Tool = "pen" | "pencil" | "brush" | "marker" | "eraser";

export type Pt = { x: number; y: number };

export type Stroke = {
  id: string;
  tool: Exclude<Tool, "eraser">;
  color: string;
  size: number;
  points: Pt[];
};

export type MarginNote = {
  id: string;
  leaf: number;
  text: string;
  at: number;
};

export type QaTurn = {
  q: string;
  lead: string;
  found: boolean;
  passages: Passage[];
  at: number;
};

export type BookNotes = {
  id: number;
  title: string;
  author: string;
  strokes: Record<string, Stroke[]>;
  comments: MarginNote[];
  qa: QaTurn[];
};

/** Paint colour for a stored ink. Dark paper lifts a dark hex so saved strokes stay visible; the stored value is unchanged. */
export function displayInk(color: string, dark: boolean): string {
  if (!dark) return color;
  const match = /^#([\da-f]{6})$/i.exec(color.trim());
  if (!match) return color;
  const hex = match[1]!;
  const channels = [hex.slice(0, 2), hex.slice(2, 4), hex.slice(4, 6)].map((part) => parseInt(part, 16));
  const [r, g, b] = channels as [number, number, number];
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  if (luminance >= 0.55) return color;
  const lift = (channel: number) => Math.round(channel + (244 - channel) * 0.82);
  return `#${channels.map((channel) => lift(channel).toString(16).padStart(2, "0")).join("")}`;
}

export const INKS: { id: string; label: string; color: string }[] = [
  { id: "gall", label: "Iron gall", color: "#1c140e" },
  { id: "lamp", label: "Lampblack", color: "#14120f" },
  { id: "blue", label: "Fountain blue", color: "#1a3a6b" },
  { id: "oxblood", label: "Oxblood", color: "#6e2430" },
  { id: "graphite", label: "Graphite", color: "#3e434a" },
  { id: "cedar", label: "Cedar pencil", color: "#5c4636" },
];

export function emptyNotes(card: Pick<Card, "id" | "title" | "author">): BookNotes {
  return { id: card.id, title: card.title, author: card.author, strokes: {}, comments: [], qa: [] };
}

function settleLeaf(oldPlains: string[], nextPlains: string[], leaf: number): number {
  if (leaf <= 0) return leaf;
  const snip = oldPlains[leaf - 1]?.slice(0, 40) ?? "";
  if (!snip) return leaf;
  const found = nextPlains.findIndex((plain) => plain.includes(snip));
  return found >= 0 ? found + 1 : leaf;
}

/** Move ink and margin notes onto the leaf that still holds the same words. */
export function rebindMarks(
  oldPlains: string[],
  nextPlains: string[],
  strokes: Record<string, Stroke[]>,
  comments: MarginNote[],
): { strokes: Record<string, Stroke[]>; comments: MarginNote[]; moved: boolean } {
  if (oldPlains.length === nextPlains.length && oldPlains.every((plain, index) => plain === nextPlains[index])) {
    return { strokes, comments, moved: false };
  }
  let moved = false;
  const nextStrokes: Record<string, Stroke[]> = {};
  for (const [key, list] of Object.entries(strokes)) {
    if (!list?.length) continue;
    const from = Number(key);
    const settled = settleLeaf(oldPlains, nextPlains, from);
    if (settled !== from) moved = true;
    const slot = String(settled);
    nextStrokes[slot] = [...(nextStrokes[slot] ?? []), ...list];
  }
  const nextComments = comments.map((comment) => {
    const settled = settleLeaf(oldPlains, nextPlains, comment.leaf);
    if (settled !== comment.leaf) moved = true;
    return settled === comment.leaf ? comment : { ...comment, leaf: settled };
  });
  if (!moved) return { strokes, comments, moved: false };
  return { strokes: nextStrokes, comments: nextComments, moved: true };
}

export function eraseNear(strokes: Stroke[], x: number, y: number, radius: number): Stroke[] {
  const out: Stroke[] = [];
  for (const stroke of strokes) {
    let current: Pt[] = [];
    const flush = (points: Pt[]) => {
      if (points.length > 1) out.push({ ...stroke, id: `${stroke.id}-${out.length}`, points });
    };
    for (const point of stroke.points) {
      const dx = point.x - x;
      const dy = point.y - y;
      if (dx * dx + dy * dy < radius * radius) {
        flush(current);
        current = [];
      } else current.push(point);
    }
    flush(current);
  }
  return out;
}

function xml(value: string): string {
  return value
    .replace(/&/g, "&" + "amp;")
    .replace(/</g, "&" + "lt;")
    .replace(/>/g, "&" + "gt;")
    .replace(/"/g, "&" + "quot;");
}

export function strokesToSvg(strokes: Stroke[]): string {
  const paths = strokes
    .filter((stroke) => stroke.points.length > 1)
    .map((stroke) => {
      const width = stroke.tool === "marker" ? stroke.size * 0.9 : stroke.tool === "brush" ? stroke.size * 0.55 : stroke.size * 0.28;
      const opacity = stroke.tool === "marker" ? 0.35 : stroke.tool === "pencil" ? 0.6 : stroke.tool === "brush" ? 0.8 : 0.92;
      const points = stroke.points.map((point) => `${(point.x * 100).toFixed(2)},${(point.y * 140).toFixed(2)}`).join(" ");
      return `<polyline points="${points}" fill="none" stroke="${xml(stroke.color)}" stroke-width="${width.toFixed(2)}" stroke-linecap="round" stroke-linejoin="round" opacity="${opacity}"/>`;
    })
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 140" width="320" height="448"><rect width="100" height="140" fill="#f4ecd8"/>${paths}</svg>`;
}

export function notesToMarkdown(notes: BookNotes, pageText: (leaf: number) => string): string {
  const leaves = new Set<number>();
  Object.keys(notes.strokes).forEach((key) => {
    if (notes.strokes[key]?.length) leaves.add(Number(key));
  });
  notes.comments.forEach((comment) => leaves.add(comment.leaf));
  const ordered = [...leaves].sort((a, b) => a - b);
  const lines: string[] = [
    `# Notes — ${notes.title}`,
    "",
    `Author: ${notes.author}`,
    `Project Gutenberg #${notes.id}`,
    "",
    "Written on Night Desk. Marks are the ink on that page. The excerpt is the text those marks sit on.",
    "",
  ];
  if (!ordered.length) lines.push("_No ink or margin notes yet._", "");
  for (const leaf of ordered) {
    const label = leaf === 0 ? "Title page" : `Page ${leaf}`;
    lines.push(`## ${label}`, "");
    const excerpt = pageText(leaf).trim();
    if (excerpt) {
      lines.push("### On the page", "", excerpt.slice(0, 1200), "");
    }
    const comments = notes.comments.filter((comment) => comment.leaf === leaf);
    if (comments.length) {
      lines.push("### Margin notes", "");
      for (const comment of comments) lines.push(`- ${comment.text}`, "");
    }
    const strokes = notes.strokes[String(leaf)] ?? [];
    if (strokes.length) {
      lines.push("### Ink", "", strokesToSvg(strokes), "");
    }
  }
  if (notes.qa.length) {
    lines.push("## Questions asked of this book", "");
    for (const turn of notes.qa) {
      lines.push(`### ${turn.q}`, "", turn.lead, "");
      for (const passage of turn.passages) {
        lines.push(`> Page ${passage.page}: ${passage.text}`, "");
      }
    }
  }
  return lines.join("\n");
}

export function downloadText(filename: string, contents: string, type: string) {
  const blob = new Blob([contents], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
