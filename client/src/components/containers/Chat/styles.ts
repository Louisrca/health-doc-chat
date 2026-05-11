import clsx from "clsx";

export const container = clsx("flex h-full flex-col gap-4 px-2 py-2");

export const chatContent = clsx(
  "flex h-full flex-col items-center justify-center overflow-y-auto rounded-xl border border-stone-200 bg-white px-2 pr-2 pb-2 pl-2",
);

export const messagesContainer = (isEmpty: boolean) =>
  clsx(
    "flex w-4/6 flex-1 scrollbar-none scrollbar-thumb-stone-300 flex-col items-center gap-2 overflow-y-auto pb-4",
    isEmpty && "justify-center",
  );
