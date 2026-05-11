import {
  useGetConversations,
  useGetMessagesByConversationId,
  usePostMessage,
} from "@Api/chat";
import { useConversation } from "@Contexts/ConversationContext";
import ChatMessages from "@Presentationals/ChatMessages/ChatMessages";
import EmptyMessagesPlaceholder from "@/components/presentationals/EmptyMessagesPlaceholder/EmptyMessagesPlaceholder";
import InputChat from "@Presentationals/InputChat/InputChat";
import type { ConversationEntry } from "@Types/conversations/conversation.type";
import type { InputsChat } from "@Types/messages/messages.type";
import { useEffect, useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useParams } from "react-router";
import * as styles from "./styles";
import ContentWrapper from "@UI/ContentWrapper/ContentWrapper";

const Chat = () => {
  const { id } = useParams();
  const { mutate: postMessage, isPending } = usePostMessage(id);
  const [conversationHistory, setConversationHistory] = useState<
    ConversationEntry[]
  >([]);

  const { conversationName, setConversationName } = useConversation();
  const { data: conversations } = useGetConversations();

  useEffect(() => {
    if (!id || !conversations) return;
    const name =
      conversations.find((conv: { id: string }) => conv.id === id)?.name ?? "";
    setConversationName?.(name);
  }, [id, conversations, setConversationName]);
  const { data: messages } = useGetMessagesByConversationId(id ?? "");

  useEffect(() => {
    if (!messages || !id) {
      setConversationHistory([]);
      return;
    }
    const entries: ConversationEntry[] = [];
    for (let i = 0; i < messages.length; i += 2) {
      const userMsg = messages[i];
      const assistantMsg = messages[i + 1];
      entries.push({
        question: userMsg?.role === "USER" ? userMsg.content : "",
        answer: assistantMsg?.role === "ASSISTANT" ? assistantMsg.content : "",
        sources: [],
      });
    }
    setConversationHistory(entries);
  }, [messages, id]);

  const { register, handleSubmit, resetField } = useForm<InputsChat>();

  const onSubmit: SubmitHandler<InputsChat> = (data) => {
    resetField("message");
    setConversationHistory((prev) => [
      ...prev,
      { question: data.message, answer: "", sources: [] },
    ]);
    postMessage(data.message, {
      onSuccess: (res) => {
        setConversationHistory((prev) => [
          ...prev.slice(0, -1),
          { question: data.message, answer: res.answer, sources: res.sources },
        ]);
      },
    });
  };

  const isEmpty = conversationHistory.length === 0;

  return (
    <ContentWrapper>
      <div className={styles.messagesContainer(isEmpty)}>
        {isEmpty ? (
          <EmptyMessagesPlaceholder isHelloMessageEnabled />
        ) : (
          <ChatMessages
            conversationName={conversationName}
            conversationHistory={conversationHistory}
          />
        )}
      </div>
      <InputChat
        register={register}
        handleSubmit={handleSubmit}
        onSubmit={onSubmit}
        isPending={isPending}
      />
    </ContentWrapper>
  );
};

export default Chat;
