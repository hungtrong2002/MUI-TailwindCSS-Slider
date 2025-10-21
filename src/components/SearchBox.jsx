import React from "react";

export default function SearchBox({ query, setQuery }) {
  return (
    <div className="w-full max-w-[1280px] mx-auto px-3 sm:px-4 md:px-6 mb-6">
      <input
        type="text"
        placeholder="Search photos by topic ..."
        className="w-full p-3 border rounded-lg shadow focus:ring-2 focus:ring-blue-500 outline-none"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </div>
  );
}
