import { questionnaire } from "./questions.js";
import * as ui from "./ui.js";

export const state = {
  currentScreen: "start",
  currentDomainIndex: 0,
  responses: {} // will store responses per domain
};

export function init() {
  ui.renderStartScreen();
}

init();
