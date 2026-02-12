// Global data store
let globalData = [];
let filteredData = [];

// Load and parse CSV data
async function loadData() {
  try {
    const data = await d3.csv("data/medical-charges.csv");

    // Parse and convert data types
    globalData = data.map((d) => ({
      age: +d.age,
      sex: d.sex,
      bmi: +d.bmi,
      children: +d.children,
      smoker: d.smoker,
      region: d.region,
      charges: +d.charges,
    }));

    filteredData = [...globalData];

    console.log(`Loaded ${globalData.length} records`);
    return globalData;
  } catch (error) {
    console.error("Error loading data:", error);
    return [];
  }
}

// Calculate statistics
function calculateStats(data) {
  const charges = data.map((d) => d.charges);
  const ages = data.map((d) => d.age);
  const bmis = data.map((d) => d.bmi);
  const smokers = data.filter((d) => d.smoker === "yes").length;

  return {
    totalRecords: data.length,
    avgCharge: d3.mean(charges) || 0,
    medianCharge: d3.median(charges) || 0,
    minCharge: d3.min(charges) || 0,
    maxCharge: d3.max(charges) || 0,
    avgAge: d3.mean(ages) || 0,
    avgBMI: d3.mean(bmis) || 0,
    smokerPercent: (smokers / data.length) * 100 || 0,
    smokerCount: smokers,
    nonSmokerCount: data.length - smokers,
  };
}

// Update metrics cards with calculated stats
function updateMetrics(data = filteredData) {
  const stats = calculateStats(data);

  // Update each metric card
  const metrics = [
    {
      selector: '[data-target="1339"]',
      value: stats.totalRecords,
      prefix: "",
      suffix: "",
    },
    {
      selector: '[data-target="13270"]',
      value: Math.round(stats.avgCharge),
      prefix: "$",
      suffix: "",
    },
    {
      selector: '[data-target="20.5"]',
      value: stats.smokerPercent.toFixed(1),
      prefix: "",
      suffix: "%",
    },
    {
      selector: '[data-target="39"]',
      value: Math.round(stats.avgAge),
      prefix: "",
      suffix: "",
    },
    {
      selector: '[data-target="30.7"]',
      value: stats.avgBMI.toFixed(1),
      prefix: "",
      suffix: "",
    },
  ];

  metrics.forEach((metric) => {
    const element = document.querySelector(metric.selector);
    if (element) {
      animateCounter(element, metric.value, metric.prefix, metric.suffix);
    }
  });

  return stats;
}

// Animate counter
function animateCounter(element, targetValue, prefix = "", suffix = "") {
  anime({
    targets: { value: 0 },
    value: targetValue,
    round: 1,
    duration: 2000,
    easing: "easeOutExpo",
    update: function (anim) {
      const currentValue = anim.animations[0].currentValue;
      element.textContent =
        prefix + Math.round(currentValue).toLocaleString() + suffix;
    },
  });
}

// Get data by filter
function getFilteredData(filters = {}) {
  let data = [...globalData];

  // Age filter
  if (filters.ageMin !== undefined && filters.ageMax !== undefined) {
    data = data.filter(
      (d) => d.age >= filters.ageMin && d.age <= filters.ageMax,
    );
  }

  // BMI filter
  if (filters.bmiMin !== undefined && filters.bmiMax !== undefined) {
    data = data.filter(
      (d) => d.bmi >= filters.bmiMin && d.bmi <= filters.bmiMax,
    );
  }

  // Region filter
  if (filters.regions && filters.regions.length > 0) {
    data = data.filter((d) => filters.regions.includes(d.region));
  }

  // Smoker filter
  if (filters.smoker && filters.smoker !== "all") {
    data = data.filter((d) => d.smoker === filters.smoker);
  }

  // Gender filter
  if (filters.gender && filters.gender !== "all") {
    data = data.filter((d) => d.sex === filters.gender);
  }

  filteredData = data;
  return data;
}

// Export functions
window.dataLoader = {
  loadData,
  calculateStats,
  updateMetrics,
  getFilteredData,
  getData: () => filteredData,
  getAllData: () => globalData,
};
