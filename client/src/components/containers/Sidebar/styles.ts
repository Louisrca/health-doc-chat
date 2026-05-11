import clsx from "clsx";

export const aside = clsx(
  "border-xs mx-2 my-2 flex min-h-0 w-58 shrink-0 flex-col rounded-xl border border-stone-200 bg-white",
);

export const container = clsx(
  "flex min-h-0 w-full flex-1 flex-col gap-2 p-2 [&>button]:w-full [&>form]:w-full",
);

export const title = clsx(
  "font-chillax cursor-pointer text-2xl font-extrabold text-indigo-700",
);

export const plusIcon = clsx("h-4 w-4 text-indigo-700");

export const separator = clsx("h-[0.05rem] w-full rounded-full bg-stone-300");

export const emptyContainer = clsx(
  "flex h-16 items-center justify-center text-xs text-stone-500",
);

export const conversationsContainer = clsx(
  "flex min-h-0 flex-1 scrollbar-none flex-col gap-2 overflow-y-auto",
);
export const arrowIcon = clsx("h-4 w-4 text-indigo-700");
