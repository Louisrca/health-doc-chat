import Button from "@UI/Button/Button";
import type {
  SubmitHandler,
  UseFormHandleSubmit,
  UseFormRegister,
} from "react-hook-form";
import { HiArrowSmUp } from "react-icons/hi";
import * as styles from "./styles";

type InputChatProps = {
  isPending: boolean;
  handleSubmit: UseFormHandleSubmit<{ message: string }>;
  onSubmit: SubmitHandler<{ message: string }>;
  register: UseFormRegister<{ message: string }>;
};

const InputChat = ({
  isPending,
  handleSubmit,
  onSubmit,
  register,
}: InputChatProps) => {
  const buttonIcon = <HiArrowSmUp className={styles.buttonIcon} />;

  return (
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
        buttonLabel="envoyer message"
      />
    </form>
  );
};

export default InputChat;
