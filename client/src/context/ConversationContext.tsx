import { createContext, useContext, useState } from "react";

export const ConversationContext = createContext<{
  conversationId?: string | null;
  conversationName?: string;
  setConversationId?: (id: string) => void;
  setConversationName?: (name: string) => void;
}>({
  conversationId: null,
  conversationName: undefined,
  setConversationId: () => {},
  setConversationName: () => {},
});

export const ConversationProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [conversationName, setConversationName] = useState<string | undefined>(
    undefined,
  );

  return (
    <ConversationContext.Provider
      value={{
        conversationId,
        conversationName,
        setConversationId,
        setConversationName,
      }}
    >
      {children}
    </ConversationContext.Provider>
  );
};

export const useConversation = () => useContext(ConversationContext);
