import { decideRequest } from "./logic.js";
import { showResult } from "./output.js";

const form = document.querySelector("#request-form");
const resultBox = document.querySelector("#result");
form.addEventListener("submit", event => {
  event.preventDefault();
  const existingText = document.querySelector("#existing-ids").value;
  const existingIds = existingText.split(",").map(value => value.trim()).filter(Boolean);
  const input = {
    requestId: document.querySelector("#request-id").value,
    seats: Number(document.querySelector("#seats").value),
    capacity: Number(document.querySelector("#capacity").value),
    alreadyReserved: Number(document.querySelector("#reserved").value),
    existingIds
  };
  showResult(resultBox, decideRequest(input));
});
