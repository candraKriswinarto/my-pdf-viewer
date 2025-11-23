import { useSearchContext } from "@pdf-viewer/react";
import { useCallback, useState, type ChangeEvent } from "react";

export default function SearchDemo() {
  const {
    search,
    setSearch,
    currentMatchPosition,
    totalMatches,
    nextMatch,
    prevMatch,
    loading,
  } = useSearchContext();

  const [value, setValue] = useState(search ?? "");

  const onChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  }, []);

  const onSearch = useCallback(() => {
    setSearch(value);
  }, [value, setSearch]);

  return (
    <div className="flex items-center gap-3">
      {/* Input */}
      <input
        className="border rounded-lg px-3 py-2 w-52 bg-gray-50"
        value={value}
        onChange={onChange}
        placeholder="Search keyword..."
      />
      <button className="btn-custom" onClick={onSearch}>
        Search
      </button>
      {/* Counter */}
      <span className="text-sm text-gray-600">
        {currentMatchPosition} / {totalMatches}
      </span>

      {/* Prev */}
      <button onClick={prevMatch} className="btn-custom">
        Prev
      </button>

      {/* Next */}
      <button onClick={nextMatch} className="btn-custom">
        Next
      </button>

      {/* Loading */}
      {loading && <span className="text-blue-600 text-sm">Searching...</span>}
    </div>
  );
}
