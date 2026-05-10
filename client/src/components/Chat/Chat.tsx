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
import { HiOutlineArrowNarrowDown } from "react-icons/hi";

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

  const { register, handleSubmit, resetField } = useForm<Inputs>();

  const onSubmit: SubmitHandler<Inputs> = (data) => {
    resetField("message");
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
      <div className={styles.chatContent}>
        <div className={styles.messagesContainer(isEmpty)}>
          {isEmpty ? (
            <div className={styles.empytContainer}>
              <div className="flex flex-col items-center justify-center">
                <p className="mb-4 text-2xl font-bold text-stone-700">
                  Bonjour ! 👋 <br />
                </p>
                <Card>
                  <p className="text-center">
                    Ajoute de nouveaux documents ou pose une question
                    directement dans le chat pour commencer la conversation.
                  </p>
                  <InputFile />
                </Card>
              </div>
            </div>
          ) : (
            <div className="flex w-full flex-col items-center gap-4">
              <h1 className={styles.chatTitle}>{conversationName}</h1>

              {conversationHistory.map((entry, index) => (
                <div
                  key={index}
                  className="mt-8 flex w-4/6 flex-col items-center justify-center gap-4 first-of-type:mt-18"
                >
                  <div className="max-w-2/3 justify-items-end self-end">
                    <Card variant="question">
                      <p className="word-break w-full">{entry.question}</p>
                    </Card>
                  </div>

                  <div className="w-full">
                    <Card variant="answer">
                      <MarkdownPreview
                        source={entry.answer}
                        style={{
                          fontSize: "0.75rem",
                          backgroundColor: "transparent",
                        }}
                      />
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <form
          className={styles.inputContainer}
          onSubmit={handleSubmit(onSubmit)}
        >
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
    </div>
  );
};

export default Chat;
