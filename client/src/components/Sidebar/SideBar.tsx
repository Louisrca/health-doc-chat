import { useNavigate, useParams } from "react-router";
import { useGetConversations } from "../../api/chat";
import InputFile from "../InputFile/InputFile";
import Button from "../ui/Button/Button";
import * as styles from "./styles";
import { useConversation } from "../../context/ConversationContext";
import { HiOutlinePlusSm } from "react-icons/hi";

const SideBar = () => {
  const { data: conversations } = useGetConversations();

  const { setConversationName } = useConversation();

  const navigate = useNavigate();
  const { id } = useParams();

  const isEmpty = !conversations || conversations.length === 0;

  const handleConversationClick = (conversationId: string) => {
    setConversationName?.(
      conversations?.find((conv: { id: string }) => conv.id === conversationId)
        ?.name ?? "",
    );
    navigate(`/conversation/${conversationId}`);
  };

  const isSelected = (conversationId: string) => {
    return id === conversationId ? "primary-selected" : "primary";
  };

  return (
    <aside className={styles.aside}>
      <div className={styles.container}>
        <h1 className="font-chillax text-2xl font-extrabold text-indigo-700">
          Wellbi
        </h1>
        <InputFile />
        <Button
          onClick={() => navigate("/")}
          icon={<HiOutlinePlusSm className="h-4 w-4 text-indigo-700" />}
        >
          Nouvelle conversation
        </Button>
        <div className="h-[0.05rem] w-full bg-stone-300"></div>
        {isEmpty ? (
          <div className="flex h-16 items-center justify-center text-xs text-stone-500">
            <span>Aucun conversation commencée.</span>
          </div>
        ) : (
          <div className="flex flex-1 min-h-0 scrollbar-none flex-col gap-2 overflow-y-auto">
            {conversations.map((conversation: { id: string; name: string }) => (
              <Button
                variant={isSelected(conversation.id)}
                onClick={() => handleConversationClick(conversation.id)}
              >
                {conversation.name}
              </Button>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
};

export default SideBar;
