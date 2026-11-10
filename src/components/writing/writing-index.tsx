"use client";

import { useState } from "react";
import { initialWritingFilters, writingFilterReducer, type ArticleSummary } from "@/lib/writing";
import { WritingIndexView } from "./writing-index-view";

export function WritingIndex({ articles }: { articles: readonly ArticleSummary[] }) {
  const [filters, setFilters] = useState(initialWritingFilters);
  return <WritingIndexView articles={articles} filters={filters} onFilterAction={(action) => setFilters((current) => writingFilterReducer(current, action))} />;
}
