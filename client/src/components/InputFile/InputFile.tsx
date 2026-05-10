import * as styles from "./styles";
import { HiOutlinePlusSm } from "react-icons/hi";
import { useUploadDocument } from "../../api/upload";
import type { ChangeEvent } from "react";

const InputFile = () => {
  const { mutate: uploadDocument, isPending, isSuccess } = useUploadDocument();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) uploadDocument(file);
  };

  return (
    <div className={styles.container}>
      <input
        type="file"
        id="file-upload"
        accept=".pdf"
        className="hidden"
        onChange={handleChange}
      />
      <label htmlFor="file-upload" className={styles.label}>
        <span>{isPending ? "Uploading..." : "Upload File"}</span>
        <span>
          <HiOutlinePlusSm className="h-4 w-4" />
        </span>
        {isSuccess && (
          <div className="mt-2 rounded-md bg-green-100 p-2 text-sm text-green-700">
            Fichier uploadé avec succès
          </div>
        )}
      </label>
    </div>
  );
};

export default InputFile;
