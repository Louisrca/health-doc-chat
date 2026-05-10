import clsx from "clsx";

export const container = clsx("flex h-full flex-col gap-4 px-2 py-2");

export const chatContent = clsx(
  "flex h-full flex-col items-center justify-center overflow-y-auto rounded-xl border border-stone-200 bg-white px-2 pr-2 pb-2 pl-2",
);

export const empytContainer = clsx(
  "flex flex-col items-center justify-center gap-6",
);

export const messagesContainer = (isEmpty: boolean) =>
  clsx(
    "flex flex-1 scrollbar-none scrollbar-thumb-stone-300 flex-col items-center gap-2 overflow-y-auto pb-4",
    isEmpty && "justify-center",
  );

export const inputContainer = clsx(
  "flex w-3/4 gap-2 rounded-xl bg-white py-2 pr-2 pl-4 shadow-[0_.25rem_1.25rem_rgba(0,0,0,0.035),0_0_0_.5px_rgba(0,0,0,0.08)] focus-within:shadow-[0_.25rem_1.25rem_rgba(0,0,0,0.06),0_0_0_.5px_rgba(0,0,0,0.2)]",
);

export const input = clsx("flex-1 text-xs focus:outline-none");

export const sendButton = clsx(
  "rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600",
);

export const chatTitle = clsx(
  "font-chillax absolute w-2/3 bg-white px-3 py-3 text-left text-sm font-semibold text-indigo-700 after:pointer-events-none after:absolute after:right-0 after:-bottom-6 after:left-0 after:h-6 after:bg-gradient-to-b after:from-white after:to-transparent",
);
