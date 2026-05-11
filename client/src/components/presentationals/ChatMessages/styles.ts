import clsx from "clsx";

export const container = clsx("flex w-full flex-col items-center gap-4");

export const chatTitle = clsx(
  "font-chillax text-md absolute w-2/3 bg-white px-3 py-3 text-left font-semibold text-indigo-700 after:pointer-events-none after:absolute after:right-0 after:-bottom-6 after:left-0 after:h-6 after:bg-gradient-to-b after:from-white after:to-transparent",
);

export const messageContainer = clsx(
  "mt-8 flex w-4/6 flex-col items-center justify-center gap-4 first-of-type:mt-18",
);

export const questionContainer = clsx("max-w-2/3 justify-items-end self-end");

export const questionContent = clsx("w-full text-justify");

export const answerContainer = clsx("w-full");

export const loadingDots = clsx("animate-pulse text-sm text-olive-700");

export const logo = clsx("font-chillax text-lg font-extrabold text-indigo-700");
