import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router";
import { ConversationProvider } from "./context/ConversationContext.tsx";
import { UploadFileProvider } from "./context/UploadFileContext.tsx";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <ConversationProvider>
          <UploadFileProvider>
            <App />
          </UploadFileProvider>
        </ConversationProvider>
      </QueryClientProvider>
    </BrowserRouter>
  </StrictMode>,
);
