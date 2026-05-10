import Button from "../ui/Button/Button";
import Card from "../ui/Card/Card";
import InputFile from "../InputFile/InputFile";
import * as styles from "./styles";
import { HiArrowSmUp } from "react-icons/hi";
import {
  useGetConversations,
  useGetMessagesByConversationId,
  usePostMessage,
} from "../../api/chat";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useState, useEffect } from "react";
import { useParams } from "react-router";
import MarkdownPreview from "@uiw/react-markdown-preview";
import { useConversation } from "../../context/ConversationContext";
import type { ConversationEntry } from "../../types/conversations/conversation.type";

type Inputs = {
  message: string;
};

const Chat = () => {
  const buttonIcon = <HiArrowSmUp className="h-4 w-4" />;
  const { mutate: postMessage, isPending } = usePostMessage();
  const [conversationHistory, setConversationHistory] = useState<
    ConversationEntry[]
  >([]);

  const { conversationName, setConversationName } = useConversation();

  const { id } = useParams();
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

  const { register, handleSubmit } = useForm<Inputs>();

  const onSubmit: SubmitHandler<Inputs> = (data) => {
    postMessage(data.message, {
      onSuccess: (res) => {
        setConversationHistory((prev) => [
          ...prev,
          { question: data.message, answer: res.answer, sources: res.sources },
        ]);
      },
    });
  };

  const isEmpty = conversationHistory.length === 0;

  return (
    <div className={styles.container}>
      <div className={styles.messagesContainer(isEmpty)}>
        {isEmpty ? (
          <Card>
            <p className="text-center">
              Poser une question relative aux documents uploadés pour obtenir
              des réponses précises et pertinentes ou ajouter de nouveaux
              documents.
            </p>
            <InputFile />
          </Card>
        ) : (
          <div className="w-full">
            <h1 className={styles.chatTitle}>{conversationName}</h1>

            {conversationHistory.map((entry, index) => (
              <div
                key={index}
                className="mt-8 flex justify-center first-of-type:mt-12"
              >
                <Card>
                  <p className="w-full text-left">
                    <strong>Q:</strong> {entry.question}
                  </p>
                  <p>
                    <strong>A:</strong>{" "}
                    <MarkdownPreview
                      source={entry.answer}
                      style={{ fontSize: "0.75rem" }}
                    />
                  </p>
                  {entry.sources.length > 0 && (
                    <div>
                      <strong>Sources:</strong>
                      <ul>
                        {entry.sources.map((source, idx) => (
                          <li key={idx}>{JSON.stringify(source)}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </Card>
              </div>
            ))}
          </div>
        )}
      </div>
      <form className={styles.inputContainer} onSubmit={handleSubmit(onSubmit)}>
        <input
          type="text"
          aria-multiline="true"
          placeholder="Type your message..."
          className={styles.input}
          {...register("message", { required: true })}
        />
        <Button
          variant={isPending ? "pending" : "send"}
          icon={buttonIcon}
          isSubmit={true}
        />
      </form>
    </div>
  );
};

export default Chat;
