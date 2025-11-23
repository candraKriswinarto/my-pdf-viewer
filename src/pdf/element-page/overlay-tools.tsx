import { useElementPageContext } from "@pdf-viewer/react";
import { useCallback, useEffect, useState } from "react";

const createHTMLElement = (
  id: string,
  pageDimension: { width: number; height: number },
  position = { x: 0, y: 0 }
) => {
  const div = document.createElement("div");
  // set id to element
  div.id = id;
  // setting style
  div.style.backgroundColor = "rgba(0, 0, 255, 0.5)";
  // set dimension as percentage of page dimension
  div.style.width = `${(100 / pageDimension.width) * 100}%`;
  div.style.height = `${(100 / pageDimension.height) * 100}%`;
  div.style.color = "white";
  div.style.padding = "2px 4px";
  div.style.borderRadius = "4px";
  div.style.position = "absolute";
  // set position as percentage of page dimension
  div.style.top = `${(position.y / pageDimension.height) * 100}%`;
  div.style.left = `${(position.x / pageDimension.width) * 100}%`;
  return div;
};

export default function ElementOverlayTools() {
  const { updateElement, clearElements, scrollToElement } =
    useElementPageContext();

  const [page, setPage] = useState(1);
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const [list, setList] = useState<
    Record<number, Array<{ x: number; y: number; removable?: boolean }>>
  >({
    [1]: [{ x: 100, y: 100 }],
  });

  useEffect(() => {
    // assume page dimension at scale 100% is 612 x 792
    const pageDimension = { width: 612, height: 792 };

    const pages = Object.keys(list);
    // list element
    Object.entries(list).forEach(([page, items]) => {
      items.forEach((item, idx) => {
        updateElement(Number(page), (_prev = []) => {
          const id = `${page}-${idx}`;
          const newElement = createHTMLElement(id, pageDimension, {
            x: item.x,
            y: item.y,
          });
          return [..._prev, newElement];
        });
      });
    });

    return () => {
      pages.forEach((page) => {
        clearElements(Number(page));
      });
      clearElements(1);
    };
  }, [updateElement, list, clearElements]);

  const handleClear = useCallback(() => {
    setList((prev) => {
      const newList = { ...prev };
      delete newList[page];
      return newList;
    });
  }, [page]);

  const handleAdd = useCallback(() => {
    setList((prev) => ({
      ...prev,
      [page]: [
        ...(prev[page] || []),
        {
          x,
          y,
        },
      ],
    }));
  }, [page, x, y]);

  const handleGoToElement = useCallback(() => {
    scrollToElement(1, 0);
  }, [scrollToElement]);

  return (
    <>
      <div>
        page:{" "}
        <input
          type="number"
          value={page}
          onChange={(e) => setPage(Number(e.target.value))}
        />
      </div>
      <div>
        x:{" "}
        <input
          type="number"
          value={x}
          onChange={(e) => setX(Number(e.target.value))}
        />
      </div>
      <div>
        y:{" "}
        <input
          type="number"
          value={y}
          onChange={(e) => setY(Number(e.target.value))}
        />
      </div>
      <div className="space-x-4">
        <button className="btn-custom" onClick={handleClear}>
          clear
        </button>
        <button className="btn-custom" onClick={handleAdd}>
          add
        </button>
        <button className="btn-custom" onClick={handleGoToElement}>
          go to first element on page 1
        </button>
      </div>
    </>
  );
}
