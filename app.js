import { fetchQuestions, ApiError } from "./js/api.js";
import { validateCard } from "./js/validation.js";
import { state, createCard } from "./js/state.js";
import { render } from "./js/render.js";
import { loadState, saveState } from "./js/storage.js";

const saved = loadState();
if (saved) {
  state.cards = saved.cards;
  state.currentIndex = saved.currentIndex;
} else {
  state.cards.push(createCard({ question: "What does HTML stand for?", answer: "HyperText Markup Language" }));
}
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

let currentController = null;
let lastRequest = null;

function setStatus(message) {
  $("import-status").textContent = message;
}

function setBusy(busy) {
  $("import-btn").disabled = busy;
  $("cancel-btn").hidden = !busy;
  $("import-form").setAttribute("aria-busy", String(busy));
}

async function runImport(request) {
  if (currentController) currentController.abort();
  currentController = new AbortController();
  const myController = currentController;
  lastRequest = request;

  $("retry-btn").hidden = true;
  setBusy(true);
  setStatus("Loading questions…");

  try {
    const items = await fetchQuestions({ ...request, signal: myController.signal });
    if (myController !== currentController) return;

    const existing = new Set(state.cards.map((c) => `${c.question}|${c.answer}`));
    let added = 0;
    for (const item of items) {
      const key = `${item.question}|${item.answer}`;
      if (existing.has(key)) continue;
      state.cards.push(createCard(item));
      existing.add(key);
      added += 1;
    }
    state.isFlipped = false;
    render();
    setStatus(added === 0 ? "Those questions were already in your deck." : `Imported ${added} new card${added === 1 ? "" : "s"}.`);
  } catch (err) {
    if (myController !== currentController) return;
    if (err instanceof ApiError && err.kind === "cancelled") {
      setStatus("Import cancelled.");
    } else {
      setStatus(err instanceof ApiError ? err.message : "Something went wrong.");
      $("retry-btn").hidden = err.kind === "empty" || err.kind === "invalid";
    }
  } finally {
    if (myController === currentController) {
      setBusy(false);
      currentController = null;
    }
  }
}

$("import-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const amount = Number($("import-amount").value);
  if (!Number.isInteger(amount) || amount < 1 || amount > 20) {
    $("import-amount-error").textContent = "Enter a whole number from 1 to 20.";
    $("import-amount").focus();
    return;
  }
  $("import-amount-error").textContent = "";
  runImport({ amount, category: $("import-category").value });
});

$("retry-btn").addEventListener("click", () => {
  if (lastRequest) runImport(lastRequest);
});

$("cancel-btn").addEventListener("click", () => {
  if (currentController) currentController.abort();
});
