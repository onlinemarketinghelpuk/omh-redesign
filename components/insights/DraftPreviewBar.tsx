"use client";

import dynamic from "next/dynamic";

// Loaded only when an editor is in draft mode: Sanity's preview tools are 201 KB, and imported directly they came with
// every blog post for every reader (27 Dec 2026).
export const DraftPreviewBar = dynamic(() => import("./DraftPreviewBarContent"));
