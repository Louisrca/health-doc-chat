import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { API_URL } from "./constants";

type PostMessageArgs = { message: string; conversationId?: string };

const postMessage = async ({ message, conversationId }: PostMessageArgs) => {
  const response = await fetch(`${API_URL}/api/v1/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question: message, conversationId }),
  });
  if (!response.ok) {
    throw new Error("Failed to send message");
  }
  return response.json() as Promise<{
    answer: string;
    sources: unknown[];
    conversationId: string;
  }>;
};

export const usePostMessage = (initialConversationId?: string) => {
  const conversationIdRef = useRef<string | undefined>(initialConversationId);

  useEffect(() => {
    conversationIdRef.current = initialConversationId;
  }, [initialConversationId]);

  return useMutation({
    mutationFn: (message: string) =>
      postMessage({ message, conversationId: conversationIdRef.current }),
    onSuccess: (data) => {
      conversationIdRef.current = data.conversationId;
    },
  });
};

export const useGetConversations = () => {
  return useQuery({
    queryKey: ["conversations"],
    queryFn: async () => {
      const response = await fetch(`${API_URL}/api/v1/chat/conversations`);
      if (!response.ok) {
        throw new Error("Failed to fetch conversations");
      }
      return response.json();
    },
  });
};

export const useGetMessagesByConversationId = (conversationId: string) => {
  return useQuery({
    queryKey: ["messages", conversationId],
    queryFn: async () => {
      const response = await fetch(
        `${API_URL}/api/v1/chat/conversations/${conversationId}/messages`,
      );
      if (!response.ok) {
        throw new Error("Failed to fetch messages");
      }
      return response.json();
    },
    enabled: !!conversationId,
  });
};

export const useDeleteConversation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(
        `${API_URL}/api/v1/chat/conversations/${id}`,
        {
          method: "DELETE",
        },
      );
      if (!response.ok) throw new Error("Failed to delete conversation");
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["conversations"] }),
  });
};
