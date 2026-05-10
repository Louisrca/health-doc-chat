import { useNavigate } from "react-router";
import { useGetConversations } from "../../api/chat";
import InputFile from "../InputFile/InputFile";
import Button from "../ui/Button/Button";
import * as styles from "./styles";

const SideBar = () => {
  const { data: conversations } = useGetConversations();

  const navigate = useNavigate();

  return (
    <aside className={styles.aside}>
      <div className={styles.container}>
        <InputFile />
        <div className="h-[0.05rem] w-full bg-stone-300"></div>
        {conversations && conversations.length > 0 ? (
          conversations.map((conversation: { id: string; name: string }) => (
            <Button
              variant="primary"
              onClick={() => navigate(`/conversation/${conversation.id}`)}
            >
              {conversation.name}
            </Button>
          ))
        ) : (
          <div className="flex h-16 items-center justify-center text-xs text-olive-500">
            <span>Aucun fichier chargé.</span>
          </div>
        )}
      </div>
    </aside>
  );
};

export default SideBar;
