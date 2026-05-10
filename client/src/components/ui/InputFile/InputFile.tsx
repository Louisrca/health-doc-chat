import * as styles from "./styles";
import { HiOutlinePlusSm } from "react-icons/hi";

const InputFile = () => {
  return (
    <form className={styles.container}>
      <input type="file" id="file-upload" className="hidden" />
      <label htmlFor="file-upload" className={styles.label}>
        <span>Upload File</span>
        <span>
          <HiOutlinePlusSm className="h-4 w-4" />
        </span>
      </label>
    </form>
  );
};

export default InputFile;
