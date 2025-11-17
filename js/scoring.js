import { state } from "./app.js";
import { questionnaire } from "./questions.js";

export function computeScores() {
  const satisfaction = {};
  const importance = {};
  const gaps = {};

  questionnaire.forEach(d => {
    const domain = d.domain;
    const res = state.responses[domain];

    const sat = average(res.satisfaction);
    const imp = res.importance;
    const gap = imp - sat;

    satisfaction[domain] = sat;
    importance[domain] = imp;
    gaps[domain] = gap;
  });

  return { satisfaction, importance, gaps };
}

function average(arr) {
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}
