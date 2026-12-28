const KEY = "flashcards.v1";

function isValidCard(c) {
  return (
    c &&
    typeof c.id === "string" &&
    typeof c.question === "string" && c.question.length > 0 &&
    typeof c.answer === "string" && c.answer.length > 0 &&
    typeof c.category === "string" &&
    typeof c.createdAt === "string"
  );
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || !Array.isArray(data.cards)) throw new Error("Bad shape");
    const seen = new Set();
    const cards = data.cards.filter((c) => {
      if (!isValidCard(c) || seen.has(c.id)) return false;
      seen.add(c.id);
      return true;
    });
    const index = Number.isInteger(data.currentIndex) ? data.currentIndex : 0;
    return { cards, currentIndex: Math.min(Math.max(index, 0), Math.max(cards.length - 1, 0)) };
  } catch (err) {
    console.warn("Saved data was invalid and was ignored.", err);
    return null;
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ cards: state.cards, currentIndex: state.currentIndex }));
  } catch (err) {
    console.warn("Could not save.", err);
  }
}
