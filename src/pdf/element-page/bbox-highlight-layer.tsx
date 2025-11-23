import { useElementPageContext } from "@pdf-viewer/react";
import { useEffect } from "react";

// ---- Types ----
type HighlightItem = {
  id: string;
  pageIndex: number;
  bbox: { x: number; y: number; width: number; height: number };
  highlightColor: string;
};

// Define highlight data structure
const highlightDataList = [
  {
    id: "highlight-1",
    pageIndex: 0, // Second page (zero-based)
    bbox: { x: 50, y: 200, width: 250, height: 50 },
    highlightColor: "rgba(255, 179, 0, 0.5)", // Orange
  },
  {
    id: "highlight-2",
    pageIndex: 1,
    bbox: { x: 200, y: 300, width: 300, height: 50 },
    highlightColor: "rgba(0, 0, 255, 0.5)", // Blue
  },
  {
    id: "highlight-3",
    pageIndex: 2, // Third page (zero-based)
    bbox: { x: 150, y: 300, width: 250, height: 100 },
    highlightColor: "rgba(255, 0, 255, 0.5)", // Magenta
  },
];

// Helper function to group highlights by page
function groupByPageIndex(highlights: HighlightItem[]) {
  return highlights.reduce<Record<number, HighlightItem[]>>((acc, item) => {
    const pageIndex = item.pageIndex;
    if (!acc[pageIndex]) {
      acc[pageIndex] = [];
    }
    acc[pageIndex].push(item);
    return acc;
  }, {});
}

export default function BboxHighlightLayer() {
  const { updateElement } = useElementPageContext();

  useEffect(() => {
    // Group highlights by page for efficient rendering
    const highlightsByPage = groupByPageIndex(highlightDataList);

    // Iterate through each page that has highlights
    for (const pageIndexStr in highlightsByPage) {
      const pageIndex = Number(pageIndexStr);
      const pageHighlights = highlightsByPage[pageIndex];

      // Update the specified page with highlight overlays
      // Note: updateElement uses 1-based page numbers
      updateElement(
        pageIndex + 1,
        (_prevElements, _dimension, _rotate, scale) => {
          // Calculate scale factor for proper positioning at any zoom level
          const scaleFactor = scale / 100;

          // Create a highlight overlay for each bbox on this page
          return pageHighlights.map((highlight, index) => {
            const { bbox, highlightColor, id } = highlight;

            return (
              <div
                key={id || `highlight-${pageIndex}-${index}`}
                style={{
                  position: "absolute",
                  // Apply scale factor to bbox coordinates
                  left: bbox.x * scaleFactor,
                  top: bbox.y * scaleFactor,
                  width: bbox.width * scaleFactor,
                  height: bbox.height * scaleFactor,
                  backgroundColor: highlightColor,
                  pointerEvents: "none",
                }}
              />
            );
          });
        }
      );
    }
  }, [updateElement]);

  return null;
}
