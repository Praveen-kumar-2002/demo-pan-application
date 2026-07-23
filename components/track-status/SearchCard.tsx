"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import SearchResult from "./SearchResult";

export default function SearchCard() {
  const [applicationId, setApplicationId] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const handleSearch = () => {
    setStatus("loading");

    setTimeout(() => {
      if (applicationId === "PAN202600001") {
        setStatus("success");
      } else {
        setStatus("error");
      }
    }, 1500);
  };

  return (
    <>
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">

        <h2 className="text-2xl font-bold text-blue-900">
          Search Application
        </h2>

        <p className="mt-2 text-blue-900">
          Enter your Application Number.
        </p>

        <div className="mt-8 flex flex-col gap-4 md:flex-row">

          <input
            type="text"
            placeholder="PAN202600001"
            value={applicationId}
            onChange={(e) => setApplicationId(e.target.value)}
            className="h-14 flex-1 rounded-xl border border-blue-300 px-5 text-blue-900 placeholder:text-blue-300 outline-none focus:border-blue-600"
          />

          <button
            onClick={handleSearch}
            className="flex h-14 items-center justify-center gap-2 rounded-xl bg-blue-900 px-8 font-semibold text-white "
          >
            <Search size={18} />
            Track Status
          </button>

        </div>

      </div>

      <SearchResult status={status} />
    </>
  );
}