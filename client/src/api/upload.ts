import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { type Document } from "@Types/documents/documents.type";
import { API_URL } from "./constants";

const uploadDocument = async (file: File): Promise<Document> => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_URL}/api/v1/documents`, {
    method: "POST",
    body: formData,
  });
  if (!response.ok) throw new Error("Failed to upload document");
  return response.json();
};

const getDocuments = async (): Promise<Document[]> => {
  const response = await fetch(`${API_URL}/api/v1/documents`);
  if (!response.ok) throw new Error("Failed to fetch documents");
  return response.json();
};

export const useGetDocuments = () => {
  return useQuery({ queryKey: ["documents"], queryFn: getDocuments });
};

export const useUploadDocument = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: uploadDocument,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["documents"] }),
  });
};

export const useDeleteDocument = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`${API_URL}/api/v1/documents/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to delete document");
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["documents"] }),
  });
};

const downloadDocument = async (id: string, name: string) => {
  const response = await fetch(`${API_URL}/api/v1/documents/${id}/download`);
  if (!response.ok) throw new Error("Failed to download document");
  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
};

export const useDownloadDocument = () => {
  return useMutation({
    mutationFn: ({ id, name }: { id: string; name: string }) =>
      downloadDocument(id, name),
  });
};
