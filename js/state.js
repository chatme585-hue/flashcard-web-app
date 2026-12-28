export function createCard({ question, answer, category = "General" }) {
  return {
    id: crypto.randomUUID(),
    question: question.trim(),
    answer: answer.trim(),
    category: category.trim(),
    createdAt: new Date().toISOString(),
  };
}

export const state = {
  cards: [],
  currentIndex: 0,
  isFlipped: false,
};
