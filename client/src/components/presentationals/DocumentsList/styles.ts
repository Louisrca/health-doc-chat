import clsx from "clsx";

export const container = clsx("flex h-full w-full flex-col");

export const title = clsx(
  "font-chillax mt-10 shrink-0 border-b border-olive-200 pb-2 text-lg font-bold text-indigo-700",
);

export const list = clsx("flex flex-1 flex-col gap-2 overflow-auto text-xs");

export const listItem = clsx(
  "flex items-center justify-between gap-2 px-4 py-4",
);

export const listItemName = clsx("font-bold text-olive-700");
