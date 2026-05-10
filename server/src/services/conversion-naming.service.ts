export const formatConversationName = (initialQuestion: string): string => {
  const maxLength = 50;
  let name = initialQuestion.trim();

  if (name.length > maxLength) {
    name = name.substring(0, maxLength) + "...";
  }

  return name;
};
