import { state } from "./app.js";
import { questionnaire } from "./questions.js";
import * as scoring from "./scoring.js";
import * as results from "./results.js";

function app() {
  return document.getElementById("app");
}

export function renderStartScreen() {
  app().innerHTML = `
    <h1>Wellbeing Questionnaire</h1>
    <p>This tool helps you understand which areas of life matter most to you and where the biggest gaps may be.</p>
    <button id="startButton">Start</button>
  `;

  document.getElementById("startButton").onclick = () => {
    state.currentDomainIndex = 0;
    renderDomainScreen();
  };
}

export function renderDomainScreen() {
  const d = questionnaire[state.currentDomainIndex];

  const progressPercent = Math.floor((state.currentDomainIndex / questionnaire.length) * 100);

  app().innerHTML = `
    <div class="progress">
      <div class="progress-inner" style="width:${progressPercent}%;"></div>
    </div>

    <h2>${d.domain}</h2>
    <div id="questions"></div>

    <div class="button-row">
      <button id="backBtn">Back</button>
      <button id="nextBtn">Next</button>
    </div>
  `;

  const qDiv = document.getElementById("questions");

  d.satisfactionItems.forEach((item, idx) => {
    qDiv.innerHTML += createLikert(item, `s${idx}`);
  });

  qDiv.innerHTML += createLikert(d.importanceItem, `importance`);

  document.getElementById("backBtn").onclick = onBack;
  document.getElementById("nextBtn").onclick = onNext;
}

function createLikert(text, name) {
  return `
    <div class="question">
      <p>${text}</p>
      <div class="likert-group">
        <label><input type="radio" name="${name}" value="1"> Strongly disagree</label>
        <label><input type="radio" name="${name}" value="2"> Disagree</label>
        <label><input type="radio" name="${name}" value="3"> Neutral</label>
        <label><input type="radio" name="${name}" value="4"> Agree</label>
        <label><input type="radio" name="${name}" value="5"> Strongly agree</label>
      </div>
    </div>
  `;
}

function collectResponses() {
  const radios = document.querySelectorAll("input[type=radio]:checked");
  if (radios.length < 4) return null;

  const out = {
    satisfaction: [],
    importance: null
  };

  radios.forEach(r => {
    if (r.name.startsWith("s")) {
      out.satisfaction.push(Number(r.value));
    } else if (r.name === "importance") {
      out.importance = Number(r.value);
    }
  });

  return out;
}

function onBack() {
  if (state.currentDomainIndex === 0) {
    renderStartScreen();
  } else {
    state.currentDomainIndex--;
    renderDomainScreen();
  }
}

function onNext() {
  const collected = collectResponses();
  if (!collected) {
    alert("Please answer all questions on this page.");
    return;
  }

  const domain = questionnaire[state.currentDomainIndex].domain;
  state.responses[domain] = collected;

  if (state.currentDomainIndex < questionnaire.length - 1) {
    state.currentDomainIndex++;
    renderDomainScreen();
  } else {
    renderSummaryScreen();
  }
}

export function renderSummaryScreen() {
  app().innerHTML = `
    <h2>You're done!</h2>
    <p>Review your results below.</p>
    <button id="resultsBtn">View Results</button>
  `;
  document.getElementById("resultsBtn").onclick = () => {
    const scores = scoring.computeScores();
    results.renderResultsScreen(scores);
  };
}
