import type { Preview } from "@storybook/react-vite";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router";
import { ConversationProvider } from "../src/contexts/ConversationContext";
import { UploadFileProvider } from "../src/contexts/UploadFileContext";
// @ts-ignore: allow side-effect CSS import in Storybook preview
import "../src/index.css";

const queryClient = new QueryClient();

const preview: Preview = {
  decorators: [
    (Story) => (
      <BrowserRouter>
        <QueryClientProvider client={queryClient}>
          <ConversationProvider>
            <UploadFileProvider>
              <Story />
            </UploadFileProvider>
          </ConversationProvider>
        </QueryClientProvider>
      </BrowserRouter>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: "todo",
    },
  },
};

export default preview;
