import clsx from "clsx";

export const aside = clsx(
  "border-xs mx-2 my-2 w-58 shrink-0 rounded-xl border border-stone-200 bg-white min-h-0 flex flex-col",
);

export const container = clsx(
  "flex w-full flex-col gap-2 p-2 min-h-0 flex-1 [&>button]:w-full [&>form]:w-full",
);
