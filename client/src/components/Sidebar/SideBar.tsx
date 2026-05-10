import { useState } from "react";
import InputFile from "../ui/InputFile/InputFile";
import * as styles from "./styles";

const SideBar = () => {
  const [uploadedFile] = useState<File | null>(null);

  return (
    <aside className={styles.aside}>
      <div className={styles.container}>
        <InputFile />
        <div className="h-[0.05rem] w-full bg-stone-300"></div>
        {uploadedFile ? (
          <div className="mt-4 rounded-md bg-green-100 p-2 text-sm text-green-700">
            Uploaded: {uploadedFile.name}
          </div>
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
