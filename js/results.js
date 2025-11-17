import { questionnaire } from "./questions.js";

export function renderResultsScreen(scores) {
  const app = document.getElementById("app");

  app.innerHTML = `
    <h2>Your Results</h2>

    <h3>Satisfaction vs Importance</h3>
    <canvas id="radarChart"></canvas>

    <h3>Gap Scores</h3>
    <canvas id="barChart"></canvas>

    <div id="summary"></div>

    <button id="restartBtn">Restart</button>
  `;

  const domains = questionnaire.map(d => d.domain);

  const radarCtx = document.getElementById("radarChart");
  new Chart(radarCtx, {
    type: "radar",
    data: {
      labels: domains,
      datasets: [
        {
          label: "Satisfaction",
          data: domains.map(d => scores.satisfaction[d]),
          borderColor: "rgba(66, 133, 244, 1)",
          backgroundColor: "rgba(66, 133, 244, 0.2)"
        },
        {
          label: "Importance",
          data: domains.map(d => scores.importance[d]),
          borderColor: "rgba(76, 175, 80, 1)",
          backgroundColor: "rgba(76, 175, 80, 0.2)"
        }
      ]
    }
  });

  const barCtx = document.getElementById("barChart");
  new Chart(barCtx, {
    type: "bar",
    data: {
      labels: domains,
      datasets: [
        {
          label: "Gap (Importance – Satisfaction)",
          data: domains.map(d => scores.gaps[d]),
          backgroundColor: "rgba(244, 67, 54, 0.6)"
        }
      ]
    }
  });

  const sortedDomains = [...domains].sort(
    (a, b) => scores.gaps[b] - scores.gaps[a]
  );
  const top3 = sortedDomains.slice(0, 3);

  const summary = document.getElementById("summary");
  summary.innerHTML = `
    <h3>Top Areas to Reflect On</h3>
    <p>${top3.join(", ")}</p>
  `;

  document.getElementById("restartBtn").onclick = () => location.reload();
}
