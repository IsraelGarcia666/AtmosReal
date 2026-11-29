import Chart from "chart.js/auto";
import $ from "jquery";

// Store the active chart and latest forecast data.
let temperatureChart = null;
let forecastData = null;

// Receive forecast data when a geographical location is selected.
export function displayTemperatureChart(daily) {
  forecastData = daily;
  renderChart();
}

// Render the chart according to the selected options.
function renderChart() {
  if (!forecastData) return;

  const canvas = document.getElementById("temperature-chart");

  // Read the user's chart preferences.
  const metric = $("#chart-metric").val();
  const chartType = $("#chart-type").val();
  const isTemperature = metric === "temperature";
  const isArea = chartType === "area";
  const isBar = chartType === "bar";
  const unit = isTemperature ? "°C" : "%";

  // Show temperature controls only when relevant.
  $("#temperature-controls").toggle(isTemperature);

  // Remove the previous chart.
  if (temperatureChart) {
    temperatureChart.destroy();
  }

  // Convert forecast dates into readable labels.
  const labels = forecastData.time.map((date) =>
    new Date(`${date}T12:00:00`).toLocaleDateString("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
    }),
  );

  // Prepare a reusable dataset configuration.
  function createDataset(label, data, color, hidden = false) {
    return {
      label: label,
      data: data,
      borderColor: color,
      backgroundColor: isArea ? `${color}40` : color,
      tension: 0.35,
      pointRadius: 4,
      borderWidth: 2,
      fill: isArea ? "start" : false,
      hidden: hidden,
    };
  }

  // Select the appropriate weather datasets.
  const datasets = isTemperature
    ? [
        createDataset(
          "Maximum temperature",
          forecastData.temperature_2m_max,
          "#f59e0b",
          !$("#show-max").is(":checked"),
        ),
        createDataset(
          "Minimum temperature",
          forecastData.temperature_2m_min,
          "#22d3ee",
          !$("#show-min").is(":checked"),
        ),
      ]
    : [
        createDataset(
          "Precipitation probability",
          forecastData.precipitation_probability_max,
          "#60a5fa",
        ),
      ];

  // Create the selected chart.
  temperatureChart = new Chart(canvas, {
    type: isBar ? "bar" : "line",

    data: {
      labels: labels,
      datasets: datasets,
    },

    options: {
      responsive: true,
      maintainAspectRatio: false,

      interaction: {
        mode: "index",
        intersect: false,
      },

      plugins: {
        legend: {
          // Temperature visibility is controlled by checkboxes.
          display: false,
        },
        tooltip: {
          callbacks: {
            label: (context) =>
              `${context.dataset.label}: ${context.parsed.y} ${unit}`,
          },
        },
      },

      scales: {
        x: {
          ticks: {
            color: "#94a3b8",
          },
          grid: {
            color: "rgba(148, 163, 184, 0.08)",
          },
        },
        y: {
          min: isTemperature ? undefined : 0,
          max: isTemperature ? undefined : 100,
          ticks: {
            color: "#94a3b8",
            callback: (value) => `${value} ${unit}`,
          },
          grid: {
            color: "rgba(148, 163, 184, 0.12)",
          },
        },
      },
    },
  });
}

// Update the chart whenever the user changes an option.
$("#chart-metric, #chart-type, #show-max, #show-min").on("change", renderChart);
