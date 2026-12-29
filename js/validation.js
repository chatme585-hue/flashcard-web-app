export const LIMITS = { question: 200, answer: 200, category: 30 };

export function validateCard({ question, answer, category }) {
  const errors = {};
  const q = question.trim();
  const a = answer.trim();
  const c = category.trim();

  if (!q) errors.question = "Please enter a question.";
  else if (q.length > LIMITS.question) errors.question = `Keep the question under ${LIMITS.question} characters.`;

  if (!a) errors.answer = "Please enter an answer.";
  else if (a.length > LIMITS.answer) errors.answer = `Keep the answer under ${LIMITS.answer} characters.`;

  if (c.length > LIMITS.category) errors.category = `Keep the category under ${LIMITS.category} characters.`;

  return errors;
}
