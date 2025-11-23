import {
  useHighlightContext,
  usePaginationContext,
  type MatchHighlight,
} from "@pdf-viewer/react";
import { useEffect } from "react";

interface GroupedHighlight {
  str: string;
  page: number;
  items: MatchHighlight[];
}

export default function HighlightSidebar() {
  const { clear, highlightMatches, highlight } = useHighlightContext();
  const { goToPage } = usePaginationContext();

  // Auto highlight when document loads
  useEffect(() => {
    highlight([
      {
        keyword: "compilation technique",
        highlightColor: "rgba(255, 179, 0, 0.5)",
      },
      {
        keyword: "JavaScript",
        highlightColor: "rgba(0, 255, 0, 0.5)",
        options: { matchCase: true, wholeWords: true },
      },
      { keyword: /\blanguage(s)?\b/, highlightColor: "rgba(255, 0, 255, 0.5)" }, // RegExp: match "language" or "languages"
    ]);
  }, []);

  // Group highlights by page for sidebar
  const grouped = Object.values(
    highlightMatches.reduce(
      (acc: Record<string, GroupedHighlight>, item: MatchHighlight) => {
        const key = `${item.keyword}_${item.page}`;
        if (!acc[key]) acc[key] = { str: item.str, page: item.page, items: [] };
        acc[key].items.push(item);
        return acc;
      },
      {} as Record<string, GroupedHighlight>
    )
  );

  return (
    <div className="p-3 w-64 border-r h-full overflow-y-auto bg-gray-50">
      <h2 className="font-semibold mb-2 text-sm">Highlighted Keywords</h2>

      <ol className="text-xs space-y-2">
        {grouped.map((g, idx) => (
          <li key={idx} className="flex items-center justify-between">
            <span>{g.str}</span>

            <button
              onClick={() => goToPage(g.page)}
              className="px-2 py-1 text-[10px] border rounded text-blue-600"
            >
              Page {g.page}
            </button>
          </li>
        ))}
      </ol>

      {highlightMatches.length === 0 && (
        <p className="text-xs text-gray-400">No highlights yet.</p>
      )}

      <button
        onClick={clear}
        className="mt-4 text-xs px-2 py-1 bg-red-100 text-red-600 rounded"
      >
        Clear Highlights
      </button>
    </div>
  );
}
