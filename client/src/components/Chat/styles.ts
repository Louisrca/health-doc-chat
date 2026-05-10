import clsx from "clsx";

export const container = clsx("flex h-full flex-col gap-4 p-4");

export const messagesContainer = (isEmpty: boolean) =>
  clsx(
    "flex flex-1 flex-col items-center gap-4 overflow-y-auto",
    isEmpty && "justify-center",
  );

export const inputContainer = clsx(
  "flex gap-2 rounded-2xl bg-white px-4 py-2 shadow-[0_.25rem_1.25rem_rgba(0,0,0,0.035),0_0_0_.5px_rgba(0,0,0,0.08)] focus-within:shadow-[0_.25rem_1.25rem_rgba(0,0,0,0.06),0_0_0_.5px_rgba(0,0,0,0.2)]",
);

export const input = clsx("flex-1 text-xs focus:outline-none");

export const sendButton = clsx(
  "rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600",
);
