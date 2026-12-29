const BASE = "https://opentdb.com/api.php";
const TIMEOUT_MS = 8000;

export class ApiError extends Error {
  constructor(message, kind) {
    super(message);
    this.kind = kind;
  }
}

const decode = (s) => decodeURIComponent(s);

function toCard(item) {
  return {
    question: decode(item.question),
    answer: decode(item.correct_answer),
    category: decode(item.category),
  };
}

function isValidItem(item) {
  return (
    item &&
    typeof item.question === "string" &&
    typeof item.correct_answer === "string" &&
    typeof item.category === "string"
  );
}

export async function fetchQuestions({ amount, category, signal }) {
  const params = new URLSearchParams({ amount: String(amount), type: "multiple", encode: "url3986" });
  if (category) params.set("category", String(category));

  const timeoutController = new AbortController();
  const timer = setTimeout(() => timeoutController.abort(), TIMEOUT_MS);
  if (signal) signal.addEventListener("abort", () => timeoutController.abort(), { once: true });

  let response;
  try {
    response = await fetch(`${BASE}?${params}`, { signal: timeoutController.signal });
  } catch (err) {
    if (err.name === "AbortError") {
      if (signal && signal.aborted) throw new ApiError("Request cancelled.", "cancelled");
      throw new ApiError("The request took too long. Please try again.", "timeout");
    }
    throw new ApiError("Could not reach the server. Check your internet connection.", "network");
  } finally {
    clearTimeout(timer);
  }

  if (response.status === 429) throw new ApiError("Too many requests. Wait a few seconds and retry.", "rate-limit");
  if (!response.ok) throw new ApiError(`The server had a problem (error ${response.status}).`, "http");

  let data;
  try {
    data = await response.json();
  } catch {
    throw new ApiError("The server sent data we could not read.", "malformed");
  }

  if (!data || typeof data.response_code !== "number" || !Array.isArray(data.results)) {
    throw new ApiError("The server sent an unexpected response.", "malformed");
  }

  switch (data.response_code) {
    case 0: break;
    case 1: throw new ApiError("No questions found for that choice. Try another category or a smaller number.", "empty");
    case 2: throw new ApiError("Those settings were not accepted.", "invalid");
    case 5: throw new ApiError("Too many requests. Wait 5 seconds and retry.", "rate-limit");
    default: throw new ApiError("The question service had a problem.", "api");
  }

  const valid = data.results.filter(isValidItem);
  if (valid.length === 0) throw new ApiError("No usable questions were returned.", "empty");
  return valid.map(toCard);
}
