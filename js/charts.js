// Chart.js visualizations for 2D data representation

let trendChart, comparisonChart, radarChart;

// Initialize all charts
function initializeCharts() {
  createTrendChart();
  createComparisonChart();
  createRadarChart();
}

// Create line chart for AQI trends over 24 hours
function createTrendChart() {
  const ctx = document.getElementById("trend-chart").getContext("2d");

  // Default to Delhi data
  const delhiData = citiesData.find((c) => c.name === "Delhi");
  const hours = Array.from({ length: 24 }, (_, i) => `${i}:00`);

  trendChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: hours,
      datasets: [
        {
          label: "Delhi AQI",
          data: delhiData.aqiByHour,
          borderColor: "#667eea",
          backgroundColor: "rgba(102, 126, 234, 0.1)",
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointRadius: 4,
          pointHoverRadius: 6,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          display: true,
          position: "top",
        },
        tooltip: {
          mode: "index",
          intersect: false,
          callbacks: {
            label: function (context) {
              const aqi = context.parsed.y;
              const category = getAQICategory(aqi);
              return `AQI: ${aqi} (${category.label})`;
            },
          },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 350,
          title: {
            display: true,
            text: "AQI Value",
          },
          grid: {
            color: "rgba(0, 0, 0, 0.05)",
          },
        },
        x: {
          title: {
            display: true,
            text: "Time of Day",
          },
          grid: {
            display: false,
          },
        },
      },
      interaction: {
        mode: "nearest",
        axis: "x",
        intersect: false,
      },
    },
  });
}

// Create bar chart for city comparison
function createComparisonChart() {
  const ctx = document.getElementById("comparison-chart").getContext("2d");

  // Get current AQI for top 10 cities
  const topCities = citiesData
    .map((city) => ({
      name: city.name,
      aqi: city.aqiByHour[12], // Noon data
    }))
    .sort((a, b) => b.aqi - a.aqi)
    .slice(0, 10);

  const colors = topCities.map((city) => {
    const category = getAQICategory(city.aqi);
    return `#${category.color.toString(16).padStart(6, "0")}`;
  });

  comparisonChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: topCities.map((c) => c.name),
      datasets: [
        {
          label: "AQI at 12:00",
          data: topCities.map((c) => c.aqi),
          backgroundColor: colors,
          borderColor: colors.map((c) => c),
          borderWidth: 2,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          callbacks: {
            label: function (context) {
              const aqi = context.parsed.y;
              const category = getAQICategory(aqi);
              return `AQI: ${aqi} (${category.label})`;
            },
          },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: "AQI Value",
          },
          grid: {
            color: "rgba(0, 0, 0, 0.05)",
          },
        },
        x: {
          title: {
            display: true,
            text: "Cities",
          },
          grid: {
            display: false,
          },
        },
      },
    },
  });
}

// Create radar chart for pollutant breakdown
function createRadarChart() {
  const ctx = document.getElementById("radar-chart").getContext("2d");

  // Default to Delhi data
  const delhiData = citiesData.find((c) => c.name === "Delhi");

  radarChart = new Chart(ctx, {
    type: "radar",
    data: {
      labels: ["PM2.5", "PM10", "NO₂", "SO₂", "CO", "O₃"],
      datasets: [
        {
          label: "Delhi Pollutants",
          data: [
            delhiData.pollutants.pm25,
            delhiData.pollutants.pm10,
            delhiData.pollutants.no2,
            delhiData.pollutants.so2,
            delhiData.pollutants.co * 50, // Scale CO for visibility
            delhiData.pollutants.o3,
          ],
          backgroundColor: "rgba(102, 126, 234, 0.2)",
          borderColor: "#667eea",
          borderWidth: 2,
          pointBackgroundColor: "#667eea",
          pointBorderColor: "#fff",
          pointHoverBackgroundColor: "#fff",
          pointHoverBorderColor: "#667eea",
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          display: true,
          position: "top",
        },
      },
      scales: {
        r: {
          beginAtZero: true,
          grid: {
            color: "rgba(0, 0, 0, 0.1)",
          },
          angleLines: {
            color: "rgba(0, 0, 0, 0.1)",
          },
          pointLabels: {
            font: {
              size: 12,
            },
          },
        },
      },
    },
  });
}

// Update charts when a city is selected
function updateChartsForCity(cityName) {
  const cityData = citiesData.find((c) => c.name === cityName);
  if (!cityData) return;

  // Update trend chart
  trendChart.data.datasets[0].label = `${cityName} AQI`;
  trendChart.data.datasets[0].data = cityData.aqiByHour;
  trendChart.update();

  // Update radar chart
  radarChart.data.datasets[0].label = `${cityName} Pollutants`;
  radarChart.data.datasets[0].data = [
    cityData.pollutants.pm25,
    cityData.pollutants.pm10,
    cityData.pollutants.no2,
    cityData.pollutants.so2,
    cityData.pollutants.co * 50,
    cityData.pollutants.o3,
  ];
  radarChart.update();
}
