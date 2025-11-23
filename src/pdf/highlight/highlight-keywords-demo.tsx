import { useHighlightContext } from "@pdf-viewer/react";
// import { useEffect } from "react";

export default function HighlightKeywordsDemo() {
  const { highlight, clear } = useHighlightContext();

  // useEffect(() => {
  //   highlight([
  //     {
  //       keyword: "JavaScript",
  //       highlightColor: "rgba(0, 255, 0, 0.5)",
  //       options: { matchCase: true, wholeWords: true },
  //     },
  //     {
  //       // This regular expression matches the word "Languages" in a case-insensitive manner
  //       keyword: /Languages/gi,
  //       highlightColor: "rgba(255, 0, 255, 0.5)",
  //     },
  //   ]);
  // }, []);

  const setHighlight = () => {
    highlight([
      {
        keyword: "JavaScript",
        highlightColor: "rgba(0, 255, 0, 0.5)",
        options: { matchCase: true, wholeWords: true },
      },
      {
        // This regular expression matches the word "Languages" in a case-insensitive manner
        keyword: /Languages/gi,
        highlightColor: "rgba(255, 0, 255, 0.5)",
      },
    ]);
  };

  return (
    <div className="space-x-2 w-full">
      <button className="btn-custom" onClick={clear}>
        Clear highlight
      </button>
      <button className="btn-custom" onClick={setHighlight}>
        highlight
      </button>
    </div>
  );
}
