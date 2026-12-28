import { state, createCard } from "./js/state.js";
import { render } from "./js/render.js";

state.cards.push(createCard({ question: "What does HTML stand for?", answer: "HyperText Markup Language" }));
state.cards.push(createCard({ question: "What does CSS stand for?", answer: "Cascading Style Sheets" }));
state.cards.push(createCard({ question: "What does JS stand for?", answer: "JavaScript" }));
render();

const $ = (id) => document.getElementById(id);

$("flip-btn").addEventListener("click", () => {
  if (state.cards.length === 0) return;
  state.isFlipped = !state.isFlipped;
  render();
});

$("next-btn").addEventListener("click", () => {
  if (state.currentIndex < state.cards.length - 1) {
    state.currentIndex += 1;
    state.isFlipped = false;
    render();
  }
});

$("prev-btn").addEventListener("click", () => {
  if (state.currentIndex > 0) {
    state.currentIndex -= 1;
    state.isFlipped = false;
    render();
  }
});

$("shuffle-btn").addEventListener("click", () => {
  for (let i = state.cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [state.cards[i], state.cards[j]] = [state.cards[j], state.cards[i]];
  }
  state.currentIndex = 0;
  state.isFlipped = false;
  render();
});

$("reset-btn").addEventListener("click", () => {
  state.currentIndex = 0;
  state.isFlipped = false;
  render();
});