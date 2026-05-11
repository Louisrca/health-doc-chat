import clsx from "clsx";

export const container = (variant: string) =>
  clsx(
    "flex w-full flex-col items-center justify-center gap-2 rounded-xl p-4 text-xs",
    {
      "border border-indigo-400 bg-indigo-700 text-white":
        variant === "question",
    },
    {
      "text-gray-500 shadow-[0_.25rem_1.25rem_rgba(0,0,0,0.035),0_0_0_.5px_rgba(0,0,0,0.08)]":
        variant === "primary",
    },
    {
      "w-full border border-olive-50 bg-olive-100 text-olive-800":
        variant === "answer",
    },
  );
