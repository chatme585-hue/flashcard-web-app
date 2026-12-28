import { validateCard } from "./js/validation.js";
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


const form = $("card-form");

function showErrors(errors) {
  for (const field of ["question", "answer", "category"]) {
    const msg = errors[field] || "";
    $(`${field}-error`).textContent = msg;
    $(field).setAttribute("aria-invalid", msg ? "true" : "false");
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const values = {
    question: $("question").value,
    answer: $("answer").value,
    category: $("category").value,
  };
  const errors = validateCard(values);
  showErrors(errors);

  if (Object.keys(errors).length > 0) {
    $(Object.keys(errors)[0]).focus();
    return;
  }

  const id = $("card-id").value;
  if (id) {
    const card = state.cards.find((c) => c.id === id);
    if (card) {
      card.question = values.question.trim();
      card.answer = values.answer.trim();
      card.category = values.category.trim() || "General";
    }
  } else {
    state.cards.push(createCard(values));
    state.currentIndex = state.cards.length - 1;
  }
  state.isFlipped = false;
  form.reset();
  $("card-id").value = "";
  render();
});


$("edit-btn").addEventListener("click", () => {
  const card = state.cards[state.currentIndex];
  if (!card) return;
  $("card-id").value = card.id;
  $("question").value = card.question;
  $("answer").value = card.answer;
  $("category").value = card.category;
  $("question").focus();
});

$("delete-btn").addEventListener("click", () => {
  if (state.cards.length === 0) return;
  if (!confirm("Delete this card?")) return;
  state.cards.splice(state.currentIndex, 1);
  state.currentIndex = Math.min(state.currentIndex, Math.max(state.cards.length - 1, 0));
  state.isFlipped = false;
  render();
});
