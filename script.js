// =====================================================================
// Board Report — Weekly Executive Summary
// Synthetic data for prototype demonstration
// =====================================================================

const C = {
  navy: "#4F46E5",
  navySoft: "rgba(79, 70, 229, 0.10)",
  green: "#047857",
  greenSoft: "rgba(4, 120, 87, 0.12)",
  red: "#BE123C",
  redSoft: "rgba(190, 18, 60, 0.10)",
  amber: "#B45309",
  text: "#0F172A",
  textMuted: "#64748B",
  border: "#E4E8F0",
  bg: "#F6F8FB",
};

const FONT_SANS = '"Inter", -apple-system, sans-serif';

Chart.defaults.font.family = FONT_SANS;
Chart.defaults.font.size = 10;
Chart.defaults.color = C.textMuted;
Chart.defaults.plugins.legend.display = false;
Chart.defaults.elements.line.tension = 0.3;
Chart.defaults.elements.point.radius = 0;
Chart.defaults.scale.grid.display = false;
Chart.defaults.scale.border.display = false;

// =====================================================================
// Mini trend charts in KFM cards (last 12 weeks)
// =====================================================================
function miniTrend(canvasId, data, color) {
  const cv = document.getElementById(canvasId);
  if (!cv) return;
  new Chart(cv, {
    type: "line",
    data: {
      labels: data.map((_, i) => i),
      datasets: [{
        data,
        borderColor: color,
        backgroundColor: ctx => {
          const c = ctx.chart.ctx;
          const g = c.createLinearGradient(0, 0, 0, 60);
          const rgb = color === C.navy ? "79, 70, 229" : color === C.green ? "4, 120, 87" : "190, 18, 60";
          g.addColorStop(0, `rgba(${rgb}, 0.18)`);
          g.addColorStop(1, `rgba(${rgb}, 0)`);
          return g;
        },
        fill: true,
        borderWidth: 1.6,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        tooltip: {
          backgroundColor: C.navy,
          titleColor: "#fff",
          bodyColor: "#fff",
          padding: 10,
          cornerRadius: 4,
          displayColors: false,
          callbacks: {
            title: (ctx) => `Неделя ${parseInt(ctx[0].label) + 7}`,
            label: (ctx) => `${ctx.parsed.y}`,
          },
        },
      },
      scales: { x: { display: false }, y: { display: false } },
      animation: { duration: 700 },
    },
  });
}

miniTrend("chartRev",     [2.8, 3.0, 3.1, 3.0, 3.2, 3.4, 3.5, 3.6, 3.55, 3.7, 3.56, 4.21], C.navy);
miniTrend("chartMargin",  [62, 63, 64, 64, 65, 66, 65.5, 66.5, 66, 66.5, 66.8, 68.2],     C.green);
miniTrend("chartEbitda",  [780, 820, 850, 870, 890, 920, 950, 940, 930, 980, 933, 1142],   C.green);
miniTrend("chartCacPb",   [5.8, 5.6, 5.5, 5.3, 5.2, 5.0, 4.8, 4.7, 4.6, 4.5, 4.5, 4.2],   C.green);

// =====================================================================
// Cohort table
// =====================================================================
const cohorts = [
  { name: "Дек 2025", students: 712, vals: [100, 88, 79, 71, 58, 47] },
  { name: "Янв 2026", students: 894, vals: [100, 87, 78, 69, 56, 44] },
  { name: "Фев 2026", students: 962, vals: [100, 89, 80, 72, 59, null] },
  { name: "Мар 2026", students: 1048, vals: [100, 90, 81, 74, null, null] },
  { name: "Апр 2026", students: 1182, vals: [100, 91, 83, 76, null, null] },
];

// Targets
const TARGETS = { 0: 100, 1: 85, 2: 78, 3: 65, 4: 50, 5: 40 };

const cohortBody = document.getElementById("cohortBoardBody");

cohorts.forEach((c, idx) => {
  const tr = document.createElement("tr");
  let html = `
    <td><span class="cohort-name">${c.name}</span></td>
    <td class="num">${c.students.toLocaleString("ru-RU")}</td>
  `;
  c.vals.forEach((v, i) => {
    if (v === null) {
      html += `<td class="num"><span style="color: ${C.textMuted}; font-size: 11px;">—</span></td>`;
    } else {
      const target = TARGETS[i];
      const cls = v >= target ? "above" : (target - v > 5 ? "below" : "");
      html += `<td class="num"><span class="cohort-num-val ${cls}">${v}%</span></td>`;
    }
  });
  html += `<td><canvas class="cohort-trend" id="cohortTrend${idx}" width="80" height="22"></canvas></td>`;
  tr.innerHTML = html;
  cohortBody.appendChild(tr);
});

// Render trend sparklines
cohorts.forEach((c, idx) => {
  const cv = document.getElementById(`cohortTrend${idx}`);
  const trendData = c.vals.filter(v => v !== null);
  new Chart(cv, {
    type: "line",
    data: {
      labels: trendData.map((_, i) => i),
      datasets: [{
        data: trendData,
        borderColor: C.navy,
        borderWidth: 1.5,
        fill: false,
      }],
    },
    options: {
      responsive: false,
      maintainAspectRatio: false,
      plugins: { tooltip: { enabled: false } },
      scales: { x: { display: false }, y: { display: false } },
      elements: { point: { radius: 0 } },
    },
  });
});
