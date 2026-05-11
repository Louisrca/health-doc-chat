import { useDeleteConversation } from "@/api/chat";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@UI/DropDownMenu/DropDownMenu";
import { FiMoreVertical } from "react-icons/fi";

import * as styles from "./styles";

type ConversationDropDownMenuProps = {
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  handleDelete?: () => void;
};

const ConversationDropDownMenu = ({
  defaultOpen,
  onOpenChange,
  handleDelete,
}: ConversationDropDownMenuProps) => {
  return (
    <DropdownMenu defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <DropdownMenuTrigger className={styles.container}>
        <FiMoreVertical className={styles.icon} />
      </DropdownMenuTrigger>
      <DropdownMenuContent className={styles.menuContent}>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Action</DropdownMenuLabel>
          <DropdownMenuItem onClick={handleDelete}>
            Supprimer la conversation
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ConversationDropDownMenu;
