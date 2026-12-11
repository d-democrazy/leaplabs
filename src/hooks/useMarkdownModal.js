// src/hooks/useMarkdownModal.js
import { useState, useCallback } from "react";

export function useMarkdownModal(globModules) {
  const [selectedItem, setSelectedItem] = useState(null);

  const openModal = useCallback(
    (item, index, filePathKey = "article") => {
      const fileName = item[filePathKey]?.split("/").pop();
      const matchedPath = Object.keys(globModules).find((path) =>
        path.endsWith(`/${fileName}`),
      );

      setSelectedItem({
        ...item,
        index,
        content: matchedPath
          ? globModules[matchedPath]
          : "Article content could not be loaded.",
      });
    },
    [globModules],
  );

  const closeModal = useCallback(() => setSelectedItem(null), []);

  return {
    selectedItem,
    isOpen: Boolean(selectedItem),
    openModal,
    closeModal,
  };
}
