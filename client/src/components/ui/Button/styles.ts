import clsx from "clsx";

export const button = (variant: string) =>
  clsx(
    "flex cursor-pointer items-center justify-between gap-2 rounded px-2 py-1 text-left text-xs transition-colors duration-200",
    {
      "hover:bg-stone-200 hover:text-indigo-700": variant === "primary",
    },
    {
      "border border-stone-200 hover:bg-stone-100": variant === "secondary",
    },
    {
      "flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-700 text-white hover:bg-indigo-500":
        variant === "send",
    },
    {
      "cursor-not-allowed opacity-50": variant === "pending",
    },
    {
      "bg-stone-200 text-indigo-700": variant === "primary-selected",
    },
    {
      "border border-red-200 bg-red-600 text-white hover:bg-red-700":
        variant === "danger",
    },
  );
