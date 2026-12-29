import { state } from "./state.js";
import { saveState } from "./storage.js";

const $ = (id) => document.getElementById(id);

export function render() {
  const total = state.cards.length;
  const text = $("card-text");

  if (total === 0) {
    text.textContent = "No cards yet. Add one below.";
    $("progress-text").textContent = "0 of 0";
    $("progress-bar").max = 1;
    $("progress-bar").value = 0;
  } else {
    const card = state.cards[state.currentIndex];
    text.textContent = state.isFlipped ? card.answer : card.question;
    $("progress-text").textContent = `Card ${state.currentIndex + 1} of ${total}`;
    $("progress-bar").max = total;
    $("progress-bar").value = state.currentIndex + 1;
  }

  $("prev-btn").disabled = total === 0 || state.currentIndex === 0;
  $("next-btn").disabled = total === 0 || state.currentIndex === total - 1;
  $("flip-btn").disabled = total === 0;
  $("shuffle-btn").disabled = total < 2;
  $("reset-btn").disabled = total === 0;
  $("edit-btn").disabled = total === 0;
  $("delete-btn").disabled = total === 0;
  saveState(state);
}