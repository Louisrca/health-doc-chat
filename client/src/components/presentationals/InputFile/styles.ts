import clsx from "clsx";

export const container = clsx("flex items-center gap-2");
export const label = clsx(
  "flex w-full cursor-pointer items-center justify-between gap-2 rounded-md border border-stone-300 bg-white px-2 py-1 text-center text-xs text-stone-700 shadow-xs hover:bg-stone-100",
);
export const labelContainerIcon = clsx("flex items-center justify-center");

export const uploadIcon = clsx("h-4 w-4 text-indigo-700");

export const closeButton = clsx("cursor-pointer");
