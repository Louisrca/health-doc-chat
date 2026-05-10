import clsx from "clsx";

export const button = (variant: string) =>
  clsx(
    "flex cursor-pointer gap-2 rounded px-2 py-2 text-left text-xs transition-colors duration-200",
    {
      "hover:bg-stone-200": variant === "primary",
    },
    {
      "border border-stone-200 hover:bg-stone-100": variant === "secondary",
    },
    {
      "flex h-8 w-8 items-center justify-center rounded-xl bg-green-500 text-white hover:bg-green-600":
        variant === "send",
    },
    {
      "cursor-not-allowed opacity-50": variant === "pending",
    },
  );
