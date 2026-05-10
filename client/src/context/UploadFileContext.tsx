import { createContext, useContext, type ReactNode } from "react";
import { useUploadDocument } from "../api/upload";

interface UploadFileContextType {
  uploadDocument: (file: File) => void;
  isPending: boolean;
  isSuccess: boolean;
}

const UploadFileContext = createContext<UploadFileContextType | null>(null);

export const UploadFileProvider = ({ children }: { children: ReactNode }) => {
  const { mutate: uploadDocument, isPending, isSuccess } = useUploadDocument();

  return (
    <UploadFileContext.Provider
      value={{ uploadDocument, isPending, isSuccess }}
    >
      {children}
    </UploadFileContext.Provider>
  );
};

export const useUploadFile = () => {
  const context = useContext(UploadFileContext);
  if (!context)
    throw new Error("useUploadFile must be used within UploadFileProvider");
  return context;
};
