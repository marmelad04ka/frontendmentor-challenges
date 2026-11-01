import { updateClock } from "./utils/utils.js";

updateClock();

const timerId = setInterval(() => {
  if (updateClock() === false) clearInterval(timerId);
}, 1000);
