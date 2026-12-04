/**
 * LapCompare — Dynamic Laptop Comparison Engine
 * Core Concepts Demonstrated:
 *   1. Form & Dropdown Menus (<form>, <select>, <optgroup>, <option>)
 *   2. JavaScript Arrays (laptops catalog, comparisonSpecs, matchupPresets)
 *   3. Conditional Logic (if / else if / else for scoring, tie-breaking, validation, brand colors)
 *   4. Dynamic DOM Manipulation (document.createElement, appendChild, classList, dataset)
 */

"use strict";

/* ==========================================================================
   1. Brand Color Themes (Authentic Silicon & GPU Colors)
   ========================================================================== */

const BRAND_THEMES = {
  NVIDIA: {
    label: "NVIDIA",
    hex: "#76b900",
    rgb: "118, 185, 0",
  },
  AMD: {
    label: "AMD",
    hex: "#ed1c24",
    rgb: "237, 28, 36",
  },
  Intel: {
    label: "Intel",
    hex: "#0071c5",
    rgb: "0, 113, 197",
  },
  Apple: {
    label: "Apple",
    hex: "#38bdf8",
    rgb: "56, 189, 248",
  },
  Qualcomm: {
    label: "Snapdragon",
    hex: "#d946ef",
    rgb: "217, 70, 239",
  },
  DEFAULT: {
    label: "Ready",
    hex: "#64748b",
    rgb: "100, 116, 139",
  },
};

/* ==========================================================================
   2. JavaScript Arrays: Curated Flagship & Popular Laptops
   ========================================================================== */

const laptops = [
  {
    id: "asus-scar-16",
    name: "ASUS ROG Strix SCAR 16",
    manufacturer: "ASUS ROG",
    group: "NVIDIA + Intel Powerhouses",
    category: "Extreme Gaming",
    preferCpuPrimary: false,
    cpu: "Intel Core i9-14900HX (24 Cores)",
    cpuBrand: "Intel",
    cpuScore: 96,
    gpu: "NVIDIA GeForce RTX 4080 (12GB)",
    gpuBrand: "NVIDIA",
    gpuScore: 95,
    ramGB: 32,
    storageGB: 2000,
    display: '16.0" Mini-LED QHD+ (240Hz)',
    displaySize: 16.0,
    refreshRate: 240,
    displayScore: 96,
    batteryWh: 90,
    batteryHours: 6.5,
    weightKg: 2.5,
    priceINR: 229990,
    os: "Windows 11 Pro",
    overallScore: 94,
    highlights: ["Nebula HDR Mini-LED", "Tri-Fan Liquid Metal", "MUX Switch"],
  },
  {
    id: "lenovo-legion-7i",
    name: "Lenovo Legion Pro 7i",
    manufacturer: "Lenovo",
    group: "NVIDIA + Intel Powerhouses",
    category: "Esports & AI Gaming",
    preferCpuPrimary: false,
    cpu: "Intel Core i9-14900HX (24 Cores)",
    cpuBrand: "Intel",
    cpuScore: 95,
    gpu: "NVIDIA GeForce RTX 4090 (16GB)",
    gpuBrand: "NVIDIA",
    gpuScore: 99,
    ramGB: 32,
    storageGB: 2000,
    display: '16.0" IPS QHD+ 500nits (240Hz)',
    displaySize: 16.0,
    refreshRate: 240,
    displayScore: 91,
    batteryWh: 99.9,
    batteryHours: 6.0,
    weightKg: 2.6,
    priceINR: 269990,
    os: "Windows 11 Home",
    overallScore: 95,
    highlights: ["RTX 4090 175W TGP", "LA2-Q AI Chip", "Vapor Chamber"],
  },
  {
    id: "asus-tuf-a16",
    name: "ASUS TUF Gaming A16 Advantage",
    manufacturer: "ASUS TUF",
    group: "AMD Ryzen & Radeon",
    category: "All-AMD Gaming",
    preferCpuPrimary: false,
    cpu: "AMD Ryzen 9 7940HS (8 Cores)",
    cpuBrand: "AMD",
    cpuScore: 86,
    gpu: "AMD Radeon RX 7700S (8GB)",
    gpuBrand: "AMD",
    gpuScore: 80,
    ramGB: 16,
    storageGB: 1000,
    display: '16.0" FHD+ IPS (165Hz)',
    displaySize: 16.0,
    refreshRate: 165,
    displayScore: 82,
    batteryWh: 90,
    batteryHours: 10.5,
    weightKg: 2.2,
    priceINR: 94990,
    os: "Windows 11 Home",
    overallScore: 84,
    highlights: ["AMD SmartShift Max", "10.5h Battery", "MIL-STD-810H"],
  },
  {
    id: "alienware-m18-amd",
    name: "Alienware m18 R1 AMD Edition",
    manufacturer: "Alienware",
    group: "AMD Ryzen & Radeon",
    category: "Desktop Replacement",
    preferCpuPrimary: false,
    cpu: "AMD Ryzen 9 7945HX (16 Cores)",
    cpuBrand: "AMD",
    cpuScore: 95,
    gpu: "AMD Radeon RX 7900M (16GB)",
    gpuBrand: "AMD",
    gpuScore: 93,
    ramGB: 32,
    storageGB: 2000,
    display: '18.0" QHD+ ComfortView+ (165Hz)',
    displaySize: 18.0,
    refreshRate: 165,
    displayScore: 89,
    batteryWh: 97,
    batteryHours: 5.5,
    weightKg: 4.0,
    priceINR: 229990,
    os: "Windows 11 Home",
    overallScore: 90,
    highlights: ['Massive 18" Canvas', "Radeon RX 7900M", "CherryMX Keys"],
  },
  {
    id: "rog-zephyrus-g14",
    name: "ASUS ROG Zephyrus G14",
    manufacturer: "ASUS ROG",
    group: "AMD Ryzen & Radeon",
    category: "Ultraportable Gaming",
    preferCpuPrimary: false,
    cpu: "AMD Ryzen 9 8945HS (8 Cores)",
    cpuBrand: "AMD",
    cpuScore: 88,
    gpu: "NVIDIA GeForce RTX 4070 (8GB)",
    gpuBrand: "NVIDIA",
    gpuScore: 86,
    ramGB: 32,
    storageGB: 1000,
    display: '14.0" 3K Nebula OLED (120Hz)',
    displaySize: 14.0,
    refreshRate: 120,
    displayScore: 97,
    batteryWh: 73,
    batteryHours: 10.0,
    weightKg: 1.5,
    priceINR: 179990,
    os: "Windows 11 Home",
    overallScore: 91,
    highlights: ["1.5 kg CNC Aluminum", "3K 120Hz OLED", "Slash Lighting"],
  },
  {
    id: "dell-xps-16",
    name: "Dell XPS 16 (9640)",
    manufacturer: "Dell",
    group: "Intel Ultrabooks & Creators",
    category: "Creator Flagship",
    preferCpuPrimary: true,
    cpu: "Intel Core Ultra 9 185H (16 Cores)",
    cpuBrand: "Intel",
    cpuScore: 89,
    gpu: "NVIDIA GeForce RTX 4070 (8GB)",
    gpuBrand: "NVIDIA",
    gpuScore: 84,
    ramGB: 32,
    storageGB: 1000,
    display: '16.3" 4K+ Tandem OLED Touch (90Hz)',
    displaySize: 16.3,
    refreshRate: 90,
    displayScore: 98,
    batteryWh: 99.5,
    batteryHours: 11.5,
    weightKg: 2.1,
    priceINR: 239990,
    os: "Windows 11 Pro",
    overallScore: 92,
    highlights: ["4K+ OLED Touch", "Machined Aluminum", "Core Ultra AI"],
  },
  {
    id: "hp-spectre-x360",
    name: "HP Spectre x360 14",
    manufacturer: "HP",
    group: "Intel Ultrabooks & Creators",
    category: "2-in-1 Ultrabook",
    preferCpuPrimary: true,
    cpu: "Intel Core Ultra 7 155H (16 Cores)",
    cpuBrand: "Intel",
    cpuScore: 82,
    gpu: "Intel Arc Graphics (8 Xe-Cores)",
    gpuBrand: "Intel",
    gpuScore: 54,
    ramGB: 16,
    storageGB: 1000,
    display: '14.0" 2.8K OLED Touch (120Hz)',
    displaySize: 14.0,
    refreshRate: 120,
    displayScore: 94,
    batteryWh: 68,
    batteryHours: 13.0,
    weightKg: 1.4,
    priceINR: 134990,
    os: "Windows 11 Home",
    overallScore: 83,
    highlights: ["360° Convertible", "9MP AI Camera", "1.4 kg Featherweight"],
  },
  {
    id: "acer-swift-go-14",
    name: "Acer Swift Go 14",
    manufacturer: "Acer",
    group: "Intel Ultrabooks & Creators",
    category: "Student & Value Ultrabook",
    preferCpuPrimary: true,
    cpu: "Intel Core Ultra 7 155H (16 Cores)",
    cpuBrand: "Intel",
    cpuScore: 81,
    gpu: "Intel Arc Graphics (8 Xe-Cores)",
    gpuBrand: "Intel",
    gpuScore: 52,
    ramGB: 16,
    storageGB: 512,
    display: '14.0" 2.8K OLED (90Hz)',
    displaySize: 14.0,
    refreshRate: 90,
    displayScore: 90,
    batteryWh: 65,
    batteryHours: 12.0,
    weightKg: 1.3,
    priceINR: 79990,
    os: "Windows 11 Home",
    overallScore: 79,
    highlights: ["Under ₹80K OLED", "TwinAir Cooling", "1.3 kg Portable"],
  },
  {
    id: "macbook-pro-16-m4",
    name: "Apple MacBook Pro 16 (M4 Max)",
    manufacturer: "Apple",
    group: "Apple & Snapdragon ARM",
    category: "Pro Studio Workstation",
    preferCpuPrimary: true,
    cpu: "Apple M4 Max (16-Core CPU)",
    cpuBrand: "Apple",
    cpuScore: 98,
    gpu: "Apple 40-Core Integrated GPU",
    gpuBrand: "Apple",
    gpuScore: 91,
    ramGB: 48,
    storageGB: 1000,
    display: '16.2" Liquid Retina XDR (120Hz)',
    displaySize: 16.2,
    refreshRate: 120,
    displayScore: 99,
    batteryWh: 100,
    batteryHours: 21.0,
    weightKg: 2.1,
    priceINR: 319990,
    os: "macOS Sequoia",
    overallScore: 96,
    highlights: ["21h Marathon Battery", "48 GB Unified RAM", "1600-nit XDR"],
  },
  {
    id: "lenovo-yoga-slim-7x",
    name: "Lenovo Yoga Slim 7x (Copilot+)",
    manufacturer: "Lenovo",
    group: "Apple & Snapdragon ARM",
    category: "AI Mobility",
    preferCpuPrimary: true,
    cpu: "Qualcomm Snapdragon X Elite (12 Cores)",
    cpuBrand: "Qualcomm",
    cpuScore: 84,
    gpu: "Qualcomm Adreno GPU (45 TOPS NPU)",
    gpuBrand: "Qualcomm",
    gpuScore: 56,
    ramGB: 16,
    storageGB: 1000,
    display: '14.5" 3K PureSight OLED Touch (90Hz)',
    displaySize: 14.5,
    refreshRate: 90,
    displayScore: 95,
    batteryWh: 70,
    batteryHours: 17.5,
    weightKg: 1.28,
    priceINR: 109990,
    os: "Windows 11 on ARM",
    overallScore: 85,
    highlights: ["1.28 kg Ultra-Slim", "17.5h Battery", "45 TOPS Copilot+ NPU"],
  },
];

/* Curated Quick Matchup Presets */
const matchupPresets = [
  {
    id: "nvidia-vs-amd",
    label: "NVIDIA vs AMD",
    leftId: "asus-scar-16",
    rightId: "asus-tuf-a16",
    dots: [BRAND_THEMES.NVIDIA.hex, BRAND_THEMES.AMD.hex],
  },
  {
    id: "intel-vs-apple",
    label: "Intel vs Apple",
    leftId: "dell-xps-16",
    rightId: "macbook-pro-16-m4",
    dots: [BRAND_THEMES.Intel.hex, BRAND_THEMES.Apple.hex],
  },
  {
    id: "ultraportable",
    label: "Intel vs Zephyrus",
    leftId: "hp-spectre-x360",
    rightId: "rog-zephyrus-g14",
    dots: [BRAND_THEMES.Intel.hex, BRAND_THEMES.NVIDIA.hex],
  },
  {
    id: "value-battle",
    label: "Budget Battle",
    leftId: "acer-swift-go-14",
    rightId: "lenovo-yoga-slim-7x",
    dots: [BRAND_THEMES.Intel.hex, BRAND_THEMES.Qualcomm.hex],
  },
];

/* Specification Comparison Rules Array */
const comparisonSpecs = [
  {
    id: "price",
    label: "Launch Price",
    category: "value",
    categoryLabel: "Value",
    rule: "lowerIsBetter",
    isMono: true,
    maxScale: 340000,
    getValue: (laptop) => laptop.priceINR,
    formatValue: (laptop) => formatINR(laptop.priceINR),
    formatDelta: (diff) => `${formatINR(Math.abs(diff))} cheaper`,
  },
  {
    id: "cpu",
    label: "Processor (CPU)",
    category: "performance",
    categoryLabel: "Performance",
    rule: "higherIsBetter",
    isMono: false,
    maxScale: 100,
    getValue: (laptop) => laptop.cpuScore,
    formatValue: (laptop) => `${laptop.cpu} — ${laptop.cpuScore}/100`,
    formatDelta: (diff) => `+${Math.abs(diff)} pts CPU power`,
  },
  {
    id: "gpu",
    label: "Graphics (GPU)",
    category: "performance",
    categoryLabel: "Performance",
    rule: "higherIsBetter",
    isMono: false,
    maxScale: 100,
    getValue: (laptop) => laptop.gpuScore,
    formatValue: (laptop) => `${laptop.gpu} — ${laptop.gpuScore}/100`,
    formatDelta: (diff) => `+${Math.abs(diff)} pts graphics`,
  },
  {
    id: "ram",
    label: "Memory (RAM)",
    category: "performance",
    categoryLabel: "Performance",
    rule: "higherIsBetter",
    isMono: true,
    maxScale: 64,
    getValue: (laptop) => laptop.ramGB,
    formatValue: (laptop) => `${laptop.ramGB} GB`,
    formatDelta: (diff) => `+${Math.abs(diff)} GB more RAM`,
  },
  {
    id: "storage",
    label: "SSD Storage",
    category: "performance",
    categoryLabel: "Performance",
    rule: "higherIsBetter",
    isMono: true,
    maxScale: 2000,
    getValue: (laptop) => laptop.storageGB,
    formatValue: (laptop) =>
      laptop.storageGB >= 1000 ? `${(laptop.storageGB / 1000).toFixed(laptop.storageGB % 1000 === 0 ? 0 : 1)} TB SSD` : `${laptop.storageGB} GB SSD`,
    formatDelta: (diff) =>
      Math.abs(diff) >= 1000 ? `+${(Math.abs(diff) / 1000).toFixed(1).replace(".0", "")} TB larger` : `+${Math.abs(diff)} GB larger`,
  },
  {
    id: "display",
    label: "Display Quality",
    category: "display",
    categoryLabel: "Display & Build",
    rule: "higherIsBetter",
    isMono: false,
    maxScale: 100,
    getValue: (laptop) => laptop.displayScore,
    formatValue: (laptop) => `${laptop.display}`,
    formatDelta: (diff) => `+${Math.abs(diff)} pts panel quality`,
  },
  {
    id: "refresh",
    label: "Refresh Rate",
    category: "display",
    categoryLabel: "Display & Build",
    rule: "higherIsBetter",
    isMono: true,
    maxScale: 240,
    getValue: (laptop) => laptop.refreshRate,
    formatValue: (laptop) => `${laptop.refreshRate} Hz`,
    formatDelta: (diff) => `+${Math.abs(diff)} Hz smoother`,
  },
  {
    id: "battery",
    label: "Battery Endurance",
    category: "value",
    categoryLabel: "Battery & Value",
    rule: "higherIsBetter",
    isMono: true,
    maxScale: 22,
    getValue: (laptop) => laptop.batteryHours,
    formatValue: (laptop) => `${laptop.batteryHours.toFixed(1)} hrs (${laptop.batteryWh} Wh)`,
    formatDelta: (diff) => `+${Math.abs(diff).toFixed(1)} hrs longer`,
  },
  {
    id: "weight",
    label: "Portability (Weight)",
    category: "display",
    categoryLabel: "Display & Build",
    rule: "lowerIsBetter",
    isMono: true,
    maxScale: 4.2,
    getValue: (laptop) => laptop.weightKg,
    formatValue: (laptop) => `${laptop.weightKg.toFixed(2)} kg`,
    formatDelta: (diff) => `${Math.abs(diff).toFixed(2)} kg lighter`,
  },
  {
    id: "os",
    label: "Operating System",
    category: "display",
    categoryLabel: "Platform",
    rule: "infoOnly",
    isMono: false,
    maxScale: 100,
    getValue: (laptop) => laptop.os,
    formatValue: (laptop) => laptop.os,
    formatDelta: () => "Platform preference",
  },
  {
    id: "overall",
    label: "Overall Lab Index",
    category: "value",
    categoryLabel: "Overall Score",
    rule: "higherIsBetter",
    isMono: true,
    maxScale: 100,
    getValue: (laptop) => laptop.overallScore,
    formatValue: (laptop) => `${laptop.overallScore} / 100`,
    formatDelta: (diff) => `+${Math.abs(diff)} pts overall`,
  },
];

/* ==========================================================================
   3. Pure Helper & Conditional Logic Functions
   ========================================================================== */

function formatINR(amount) {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

function findLaptopById(id) {
  return laptops.find((item) => item.id === id) || null;
}

/**
 * Resolves authentic primary and secondary brand colors for a laptop.
 * Uses conditional checks on CPU and GPU silicon brands.
 */
function getLaptopColors(laptop) {
  if (!laptop) {
    return {
      primary: BRAND_THEMES.DEFAULT,
      secondary: BRAND_THEMES.DEFAULT,
      tagText: "Ready",
    };
  }

  const cpuTheme = BRAND_THEMES[laptop.cpuBrand] || BRAND_THEMES.DEFAULT;
  const gpuTheme = BRAND_THEMES[laptop.gpuBrand] || BRAND_THEMES.DEFAULT;

  let primary = gpuTheme;
  let secondary = cpuTheme;

  if (laptop.preferCpuPrimary) {
    primary = cpuTheme;
    secondary = gpuTheme;
  } else if (laptop.gpuBrand === "Intel" && laptop.cpuBrand === "Intel") {
    primary = cpuTheme;
    secondary = cpuTheme;
  }

  const tagText =
    laptop.cpuBrand === laptop.gpuBrand
      ? primary.label
      : `${cpuTheme.label} + ${gpuTheme.label}`;

  return { primary, secondary, tagText };
}

/**
 * Compares two laptops on a single spec rule using conditional statements.
 */
function compareSingleSpec(laptopA, laptopB, spec) {
  const rawA = spec.getValue(laptopA);
  const rawB = spec.getValue(laptopB);
  const formattedA = spec.formatValue(laptopA);
  const formattedB = spec.formatValue(laptopB);

  let winner = "tie";
  let verdictText = "Even Match";
  let barPercentA = 50;
  let barPercentB = 50;

  if (spec.rule === "infoOnly") {
    if (rawA === rawB) {
      winner = "tie";
      verdictText = "Identical OS";
    } else {
      winner = "info";
      verdictText = spec.formatDelta(0);
    }
    return {
      spec,
      rawA,
      rawB,
      formattedA,
      formattedB,
      winner,
      verdictText,
      barPercentA: 0,
      barPercentB: 0,
      showBars: false,
    };
  }

  const diff = rawA - rawB;

  if (spec.rule === "higherIsBetter") {
    if (rawA > rawB) {
      winner = "left";
      verdictText = spec.formatDelta(diff);
    } else if (rawB > rawA) {
      winner = "right";
      verdictText = spec.formatDelta(diff);
    } else {
      winner = "tie";
      verdictText = "Exact Tie";
    }
    barPercentA = Math.min(100, Math.max(12, Math.round((rawA / spec.maxScale) * 100)));
    barPercentB = Math.min(100, Math.max(12, Math.round((rawB / spec.maxScale) * 100)));
  } else if (spec.rule === "lowerIsBetter") {
    if (rawA < rawB) {
      winner = "left";
      verdictText = spec.formatDelta(diff);
    } else if (rawB < rawA) {
      winner = "right";
      verdictText = spec.formatDelta(diff);
    } else {
      winner = "tie";
      verdictText = "Exact Tie";
    }
    // For lower-is-better specs (price, weight), invert proportion so better/lighter fills further
    barPercentA = Math.min(100, Math.max(15, Math.round((1 - rawA / (spec.maxScale * 1.15)) * 100)));
    barPercentB = Math.min(100, Math.max(15, Math.round((1 - rawB / (spec.maxScale * 1.15)) * 100)));
  }

  return {
    spec,
    rawA,
    rawB,
    formattedA,
    formattedB,
    winner,
    verdictText,
    barPercentA,
    barPercentB,
    showBars: true,
  };
}

/**
 * Compares all specs in comparisonSpecs array between Laptop A and Laptop B.
 */
function evaluateComparison(laptopA, laptopB) {
  return comparisonSpecs.map((spec) => compareSingleSpec(laptopA, laptopB, spec));
}

/**
 * Computes overall head-to-head tally and category recommendations using arrays & conditions.
 */
function computeOverallVerdict(laptopA, laptopB, results) {
  let leftWins = 0;
  let rightWins = 0;
  let ties = 0;

  for (const row of results) {
    if (row.winner === "left") {
      leftWins += 1;
    } else if (row.winner === "right") {
      rightWins += 1;
    } else if (row.winner === "tie") {
      ties += 1;
    }
  }

  // Determine overall headline champion
  let overallSide = "tie";
  if (leftWins > rightWins) {
    overallSide = "left";
  } else if (rightWins > leftWins) {
    overallSide = "right";
  } else if (laptopA.overallScore > laptopB.overallScore) {
    overallSide = "left";
  } else if (laptopB.overallScore > laptopA.overallScore) {
    overallSide = "right";
  }

  // Category 1: Raw Performance Champion (CPU + GPU combined)
  const perfA = laptopA.cpuScore + laptopA.gpuScore;
  const perfB = laptopB.cpuScore + laptopB.gpuScore;
  let perfWinner = "Evenly Matched";
  let perfReason = `Both score ${perfA}/200 combined CPU+GPU power.`;
  let perfSide = "tie";
  if (perfA > perfB) {
    perfWinner = laptopA.name;
    perfReason = `Leads by +${perfA - perfB} combined CPU/GPU benchmark points.`;
    perfSide = "left";
  } else if (perfB > perfA) {
    perfWinner = laptopB.name;
    perfReason = `Leads by +${perfB - perfA} combined CPU/GPU benchmark points.`;
    perfSide = "right";
  }

  // Category 2: Mobility & Battery Champion
  const mobilityA = laptopA.batteryHours * 3 - laptopA.weightKg * 5;
  const mobilityB = laptopB.batteryHours * 3 - laptopB.weightKg * 5;
  let mobilityWinner = "Evenly Matched";
  let mobilityReason = `${laptopA.batteryHours}h battery & ${laptopA.weightKg}kg chassis.`;
  let mobilitySide = "tie";
  if (mobilityA > mobilityB) {
    mobilityWinner = laptopA.name;
    mobilityReason = `${laptopA.batteryHours}h battery at ${laptopA.weightKg} kg.`;
    mobilitySide = "left";
  } else if (mobilityB > mobilityA) {
    mobilityWinner = laptopB.name;
    mobilityReason = `${laptopB.batteryHours}h battery at ${laptopB.weightKg} kg.`;
    mobilitySide = "right";
  }

  // Category 3: Performance-per-Rupee Value Champion
  const valueRatioA = (laptopA.overallScore / laptopA.priceINR) * 100000;
  const valueRatioB = (laptopB.overallScore / laptopB.priceINR) * 100000;
  let valueWinner = "Evenly Matched";
  let valueReason = "Identical performance-per-rupee ratio.";
  let valueSide = "tie";
  if (valueRatioA > valueRatioB) {
    valueWinner = laptopA.name;
    valueReason =
      laptopA.priceINR < laptopB.priceINR
        ? `Saves ${formatINR(laptopB.priceINR - laptopA.priceINR)} with ${laptopA.overallScore}/100 score.`
        : `Delivers stronger overall value ratio per rupee.`;
    valueSide = "left";
  } else if (valueRatioB > valueRatioA) {
    valueWinner = laptopB.name;
    valueReason =
      laptopB.priceINR < laptopA.priceINR
        ? `Saves ${formatINR(laptopA.priceINR - laptopB.priceINR)} with ${laptopB.overallScore}/100 score.`
        : `Delivers stronger overall value ratio per rupee.`;
    valueSide = "right";
  }

  return {
    leftWins,
    rightWins,
    ties,
    overallSide,
    categories: [
      { kicker: "Raw Performance", winner: perfWinner, reason: perfReason, side: perfSide },
      { kicker: "Battery & Portability", winner: mobilityWinner, reason: mobilityReason, side: mobilitySide },
      { kicker: "Value Efficiency", winner: valueWinner, reason: valueReason, side: valueSide },
    ],
  };
}

/* ==========================================================================
   4. Browser UI State & DOM Controllers
   ========================================================================== */

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    const state = {
      leftId: "asus-scar-16",
      rightId: "asus-tuf-a16",
      specFilter: "all",
      diffOnly: false,
      catalogBrand: "ALL",
    };

    // Cached DOM references
    const dom = {
      rootStyle: document.documentElement.style,
      form: document.getElementById("compareForm"),
      selectLeft: document.getElementById("laptopOneSelect"),
      selectRight: document.getElementById("laptopTwoSelect"),
      selectFieldLeft: document.getElementById("selectFieldLeft"),
      selectFieldRight: document.getElementById("selectFieldRight"),
      leftBrandTag: document.getElementById("leftBrandTag"),
      rightBrandTag: document.getElementById("rightBrandTag"),
      previewLeft: document.getElementById("previewLeft"),
      previewRight: document.getElementById("previewRight"),
      swapBtn: document.getElementById("swapBtn"),
      resetBtn: document.getElementById("resetBtn"),
      formFeedback: document.getElementById("formFeedback"),
      presetContainer: document.getElementById("presetContainer"),
      emptyState: document.getElementById("emptyState"),
      verdictSection: document.getElementById("verdictSection"),
      tableSection: document.getElementById("tableSection"),
      tableStage: document.getElementById("tableStage"),
      tableMount: document.getElementById("tableMount"),
      filterPills: document.getElementById("filterPills"),
      diffOnlyToggle: document.getElementById("diffOnlyToggle"),
      catalogGrid: document.getElementById("catalogGrid"),
      brandFilterPills: document.getElementById("brandFilterPills"),
    };

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ----------------------------------------------------------------------
       Populate Dropdown Menus Dynamically from the laptops Array
       ---------------------------------------------------------------------- */
    function populateDropdowns() {
      const grouped = new Map();

      for (const laptop of laptops) {
        if (!grouped.has(laptop.group)) {
          grouped.set(laptop.group, []);
        }
        grouped.get(laptop.group).push(laptop);
      }

      const populateSelect = (selectEl, placeholderText) => {
        selectEl.replaceChildren();

        const placeholder = document.createElement("option");
        placeholder.value = "";
        placeholder.textContent = placeholderText;
        selectEl.appendChild(placeholder);

        grouped.forEach((items, groupName) => {
          const optgroup = document.createElement("optgroup");
          optgroup.label = groupName;

          for (const laptop of items) {
            const option = document.createElement("option");
            option.value = laptop.id;
            option.textContent = `${laptop.name} (${laptop.cpuBrand} / ${laptop.gpuBrand} — ${formatINR(laptop.priceINR)})`;
            optgroup.appendChild(option);
          }

          selectEl.appendChild(optgroup);
        });
      };

      populateSelect(dom.selectLeft, "-- Choose Laptop Model A --");
      populateSelect(dom.selectRight, "-- Choose Laptop Model B --");
    }

    /* ----------------------------------------------------------------------
       Render Quick Matchup Preset Buttons
       ---------------------------------------------------------------------- */
    function renderPresets() {
      dom.presetContainer.replaceChildren();

      for (const preset of matchupPresets) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "preset-btn";
        btn.dataset.presetId = preset.id;

        const dots = document.createElement("span");
        dots.className = "preset-dots";
        dots.setAttribute("aria-hidden", "true");

        for (const color of preset.dots) {
          const dot = document.createElement("span");
          dot.style.backgroundColor = color;
          dots.appendChild(dot);
        }

        const label = document.createElement("span");
        label.textContent = preset.label;

        btn.appendChild(dots);
        btn.appendChild(label);

        btn.addEventListener("click", () => {
          state.leftId = preset.leftId;
          state.rightId = preset.rightId;
          dom.selectLeft.value = state.leftId;
          dom.selectRight.value = state.rightId;
          clearValidationErrors();
          syncAllUI({ triggerScan: true, animateMorph: true });
        });

        dom.presetContainer.appendChild(btn);
      }
    }

    function updatePresetActiveState() {
      const buttons = dom.presetContainer.querySelectorAll(".preset-btn");
      buttons.forEach((btn) => {
        const preset = matchupPresets.find((p) => p.id === btn.dataset.presetId);
        const isMatch =
          preset && preset.leftId === state.leftId && preset.rightId === state.rightId;
        btn.classList.toggle("is-active", Boolean(isMatch));
      });
    }

    /* ----------------------------------------------------------------------
       Apply Dynamic CSS Brand Colors per Side
       ---------------------------------------------------------------------- */
    function applySideTheme(side, laptop) {
      const { primary, secondary, tagText } = getLaptopColors(laptop);
      const prefix = side === "left" ? "--left" : "--right";

      dom.rootStyle.setProperty(`${prefix}-brand`, primary.hex);
      dom.rootStyle.setProperty(`${prefix}-secondary`, secondary.hex);
      dom.rootStyle.setProperty(`${prefix}-rgb`, primary.rgb);
      dom.rootStyle.setProperty(`${prefix}-secondary-rgb`, secondary.rgb);

      const tagEl = side === "left" ? dom.leftBrandTag : dom.rightBrandTag;
      tagEl.textContent = tagText;
    }

    /* ----------------------------------------------------------------------
       Create Dynamic Laptop SVG Chassis Artwork (Safe SVG DOM)
       ---------------------------------------------------------------------- */
    function createLaptopSVG(primaryHex, secondaryHex, uid) {
      const svgNS = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("viewBox", "0 0 180 105");
      svg.setAttribute("class", "laptop-svg");
      svg.setAttribute("aria-hidden", "true");

      const defs = document.createElementNS(svgNS, "defs");
      const gradId = `screenGrad-${uid}`;
      const grad = document.createElementNS(svgNS, "linearGradient");
      grad.setAttribute("id", gradId);
      grad.setAttribute("x1", "0%");
      grad.setAttribute("y1", "0%");
      grad.setAttribute("x2", "100%");
      grad.setAttribute("y2", "100%");

      const stop1 = document.createElementNS(svgNS, "stop");
      stop1.setAttribute("offset", "0%");
      stop1.setAttribute("stop-color", primaryHex);
      stop1.setAttribute("stop-opacity", "0.88");

      const stop2 = document.createElementNS(svgNS, "stop");
      stop2.setAttribute("offset", "100%");
      stop2.setAttribute("stop-color", secondaryHex);
      stop2.setAttribute("stop-opacity", "0.75");

      grad.appendChild(stop1);
      grad.appendChild(stop2);
      defs.appendChild(grad);
      svg.appendChild(defs);

      // Lid / Screen bezel
      const bezel = document.createElementNS(svgNS, "rect");
      bezel.setAttribute("x", "22");
      bezel.setAttribute("y", "8");
      bezel.setAttribute("width", "136");
      bezel.setAttribute("height", "74");
      bezel.setAttribute("rx", "7");
      bezel.setAttribute("fill", "#0b1120");
      bezel.setAttribute("stroke", primaryHex);
      bezel.setAttribute("stroke-opacity", "0.55");
      bezel.setAttribute("stroke-width", "1.6");
      svg.appendChild(bezel);

      // Glowing Display Panel
      const screen = document.createElementNS(svgNS, "rect");
      screen.setAttribute("x", "27");
      screen.setAttribute("y", "13");
      screen.setAttribute("width", "126");
      screen.setAttribute("height", "64");
      screen.setAttribute("rx", "4");
      screen.setAttribute("fill", `url(#${gradId})`);
      screen.setAttribute("fill-opacity", "0.24");
      svg.appendChild(screen);

      // Geometric Wallpaper Wave
      const wave = document.createElementNS(svgNS, "path");
      wave.setAttribute("d", "M27 60 C55 32, 95 72, 153 34 L153 77 L27 77 Z");
      wave.setAttribute("fill", `url(#${gradId})`);
      wave.setAttribute("fill-opacity", "0.55");
      svg.appendChild(wave);

      // Subtle UI lines inside screen
      const bar = document.createElementNS(svgNS, "rect");
      bar.setAttribute("x", "35");
      bar.setAttribute("y", "21");
      bar.setAttribute("width", "44");
      bar.setAttribute("height", "5");
      bar.setAttribute("rx", "2.5");
      bar.setAttribute("fill", "#ffffff");
      bar.setAttribute("fill-opacity", "0.7");
      svg.appendChild(bar);

      // Base Deck
      const base = document.createElementNS(svgNS, "path");
      base.setAttribute("d", "M10 84 L170 84 L176 94 C176 96 174 97 171 97 L9 97 C6 97 4 96 4 94 Z");
      base.setAttribute("fill", "#1e293b");
      base.setAttribute("stroke", "#475569");
      base.setAttribute("stroke-width", "1");
      svg.appendChild(base);

      // RGB Keyboard Glow Strip
      const kbGlow = document.createElementNS(svgNS, "rect");
      kbGlow.setAttribute("x", "30");
      kbGlow.setAttribute("y", "87");
      kbGlow.setAttribute("width", "120");
      kbGlow.setAttribute("height", "2.5");
      kbGlow.setAttribute("rx", "1.2");
      kbGlow.setAttribute("fill", primaryHex);
      svg.appendChild(kbGlow);

      // Trackpad Notch
      const trackpad = document.createElementNS(svgNS, "rect");
      trackpad.setAttribute("x", "74");
      trackpad.setAttribute("y", "91.5");
      trackpad.setAttribute("width", "32");
      trackpad.setAttribute("height", "3");
      trackpad.setAttribute("rx", "1.5");
      trackpad.setAttribute("fill", "#64748b");
      svg.appendChild(trackpad);

      return svg;
    }

    /* ----------------------------------------------------------------------
       Animate Numeric Counters Smoothly
       ---------------------------------------------------------------------- */
    function animateNumber(el, targetValue, duration = 600, prefix = "", suffix = "") {
      if (prefersReducedMotion) {
        el.textContent = `${prefix}${targetValue}${suffix}`;
        return;
      }

      const startTime = performance.now();
      const startValue = 0;

      function tick(now) {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(startValue + (targetValue - startValue) * eased);
        el.textContent = `${prefix}${current}${suffix}`;

        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      }

      requestAnimationFrame(tick);
    }

    /* ----------------------------------------------------------------------
       Render Live Preview Card for Left / Right Slots
       ---------------------------------------------------------------------- */
    function renderPreviewCard(container, laptop, side, animClass = "") {
      container.replaceChildren();

      if (animClass) {
        container.classList.remove("card-morph", "swap-glide-left", "swap-glide-right");
        void container.offsetWidth; // trigger clean CSS reflow for re-animation
        container.classList.add(animClass);
      }

      if (!laptop) {
        const empty = document.createElement("div");
        empty.className = "preview-card__empty";
        empty.textContent =
          side === "left"
            ? "Select Laptop Model A from the dropdown above."
            : "Select Laptop Model B from the dropdown above.";
        container.appendChild(empty);
        return;
      }

      const { primary, secondary } = getLaptopColors(laptop);
      const cpuTheme = BRAND_THEMES[laptop.cpuBrand] || BRAND_THEMES.DEFAULT;
      const gpuTheme = BRAND_THEMES[laptop.gpuBrand] || BRAND_THEMES.DEFAULT;

      // Top Header (Category, Title, Price)
      const head = document.createElement("div");
      head.className = "preview-head";

      const titleWrap = document.createElement("div");
      const cat = document.createElement("div");
      cat.className = "preview-category";
      cat.textContent = `${laptop.manufacturer} • ${laptop.category}`;

      const title = document.createElement("h3");
      title.className = "preview-title";
      title.textContent = laptop.name;

      titleWrap.appendChild(cat);
      titleWrap.appendChild(title);

      const price = document.createElement("div");
      price.className = "preview-price";
      price.textContent = formatINR(laptop.priceINR);

      head.appendChild(titleWrap);
      head.appendChild(price);

      // Middle Visual Row (Custom Laptop SVG + Animated Power Ring Gauge)
      const visual = document.createElement("div");
      visual.className = "laptop-visual";
      visual.appendChild(createLaptopSVG(primary.hex, secondary.hex, `${side}-${laptop.id}`));

      const gaugeWrap = document.createElement("div");
      gaugeWrap.className = "score-gauge";

      const svgNS = "http://www.w3.org/2000/svg";
      const gaugeSvg = document.createElementNS(svgNS, "svg");
      gaugeSvg.setAttribute("viewBox", "0 0 80 80");
      gaugeSvg.setAttribute("aria-hidden", "true");

      const radius = 32;
      const circumference = 2 * Math.PI * radius;

      const trackCircle = document.createElementNS(svgNS, "circle");
      trackCircle.setAttribute("cx", "40");
      trackCircle.setAttribute("cy", "40");
      trackCircle.setAttribute("r", String(radius));
      trackCircle.setAttribute("class", "score-gauge__track");

      const fillCircle = document.createElementNS(svgNS, "circle");
      fillCircle.setAttribute("cx", "40");
      fillCircle.setAttribute("cy", "40");
      fillCircle.setAttribute("r", String(radius));
      fillCircle.setAttribute("class", "score-gauge__fill");
      fillCircle.setAttribute("stroke", primary.hex);
      fillCircle.setAttribute("stroke-dasharray", String(circumference));
      fillCircle.setAttribute("stroke-dashoffset", String(circumference));

      gaugeSvg.appendChild(trackCircle);
      gaugeSvg.appendChild(fillCircle);

      const gaugeText = document.createElement("div");
      gaugeText.className = "score-gauge__text";

      const gaugeNum = document.createElement("span");
      gaugeNum.className = "score-gauge__value";
      gaugeNum.textContent = "0";

      const gaugeLabel = document.createElement("span");
      gaugeLabel.className = "score-gauge__label";
      gaugeLabel.textContent = "Index";

      gaugeText.appendChild(gaugeNum);
      gaugeText.appendChild(gaugeLabel);

      gaugeWrap.appendChild(gaugeSvg);
      gaugeWrap.appendChild(gaugeText);
      visual.appendChild(gaugeWrap);

      // Animate SVG circular stroke & number
      const targetOffset = circumference * (1 - laptop.overallScore / 100);
      requestAnimationFrame(() => {
        fillCircle.style.strokeDashoffset = String(targetOffset);
      });
      animateNumber(gaugeNum, laptop.overallScore, 650);

      // Silicon Brand Badges (CPU & GPU with authentic brand color dots)
      const badges = document.createElement("div");
      badges.className = "silicon-badges";

      const makeSiliconRow = (role, text, colorHex) => {
        const row = document.createElement("div");
        row.className = "silicon-badge";

        const dot = document.createElement("span");
        dot.className = "silicon-badge__dot";
        dot.style.backgroundColor = colorHex;
        dot.style.boxShadow = `0 0 10px ${colorHex}`;

        const roleEl = document.createElement("span");
        roleEl.className = "silicon-badge__role";
        roleEl.textContent = role;

        const nameEl = document.createElement("span");
        nameEl.className = "silicon-badge__name";
        nameEl.textContent = text;

        row.appendChild(dot);
        row.appendChild(roleEl);
        row.appendChild(nameEl);
        return row;
      };

      badges.appendChild(makeSiliconRow("CPU", laptop.cpu, cpuTheme.hex));
      badges.appendChild(makeSiliconRow("GPU", laptop.gpu, gpuTheme.hex));

      // Quick Highlights Chips
      const highlights = document.createElement("div");
      highlights.className = "preview-highlights";
      for (const item of laptop.highlights) {
        const chip = document.createElement("span");
        chip.className = "highlight-chip";
        chip.textContent = item;
        highlights.appendChild(chip);
      }

      container.appendChild(head);
      container.appendChild(visual);
      container.appendChild(badges);
      container.appendChild(highlights);
    }

    /* ----------------------------------------------------------------------
       Render Verdict & Scoreboard Section
       ---------------------------------------------------------------------- */
    function renderVerdict(laptopA, laptopB, results) {
      dom.verdictSection.replaceChildren();
      const verdict = computeOverallVerdict(laptopA, laptopB, results);
      const colorsA = getLaptopColors(laptopA);
      const colorsB = getLaptopColors(laptopB);

      const top = document.createElement("div");
      top.className = "verdict-top";

      // Headline + Trophy
      const headline = document.createElement("div");
      headline.className = "verdict-headline";

      const trophy = document.createElement("div");
      trophy.className = "verdict-trophy";
      const winnerColor =
        verdict.overallSide === "left"
          ? colorsA.primary.hex
          : verdict.overallSide === "right"
            ? colorsB.primary.hex
            : "#94a3b8";
      trophy.style.background = `linear-gradient(135deg, ${winnerColor}33, rgba(15,23,42,0.8))`;
      trophy.style.borderColor = `${winnerColor}88`;
      trophy.style.color = winnerColor;

      const svgNS = "http://www.w3.org/2000/svg";
      const trophySvg = document.createElementNS(svgNS, "svg");
      trophySvg.setAttribute("viewBox", "0 0 24 24");
      trophySvg.setAttribute("fill", "none");
      const path = document.createElementNS(svgNS, "path");
      path.setAttribute(
        "d",
        "M8 21H16M12 17V21M7 4H17V10C17 12.7614 14.7614 15 12 15C9.23858 15 7 12.7614 7 10V4ZM7 6H4V8C4 9.65685 5.34315 11 7 11M17 6H20V8C20 9.65685 18.6569 11 17 11"
      );
      path.setAttribute("stroke", "currentColor");
      path.setAttribute("stroke-width", "1.9");
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("stroke-linejoin", "round");
      trophySvg.appendChild(path);
      trophy.appendChild(trophySvg);

      const textBlock = document.createElement("div");
      const eyebrow = document.createElement("div");
      eyebrow.className = "verdict-eyebrow";
      eyebrow.textContent = "Head-to-Head Verdict";

      const title = document.createElement("h2");
      title.id = "verdictTitle";
      title.className = "verdict-title";

      const summary = document.createElement("p");
      summary.className = "verdict-summary";

      if (verdict.overallSide === "left") {
        title.textContent = `${laptopA.name} Takes the Overall Lead`;
        summary.textContent = `Wins ${verdict.leftWins} comparison metrics (${verdict.ties} ties) with stronger overall versatility across key benchmarks.`;
      } else if (verdict.overallSide === "right") {
        title.textContent = `${laptopB.name} Takes the Overall Lead`;
        summary.textContent = `Wins ${verdict.rightWins} comparison metrics (${verdict.ties} ties) with stronger overall versatility across key benchmarks.`;
      } else {
        title.textContent = "Dead Heat — Equally Matched Contenders";
        summary.textContent = `Both machines split the comparison ${verdict.leftWins}–${verdict.rightWins}; choose based on your priority category below.`;
      }

      textBlock.appendChild(eyebrow);
      textBlock.appendChild(title);
      textBlock.appendChild(summary);

      headline.appendChild(trophy);
      headline.appendChild(textBlock);

      // Scoreboard Counter Box
      const scoreboard = document.createElement("div");
      scoreboard.className = "score-scoreboard";

      const makeStat = (val, label, colorHex) => {
        const stat = document.createElement("div");
        stat.className = "scoreboard-stat";

        const num = document.createElement("span");
        num.className = "scoreboard-stat__num";
        num.style.color = colorHex;
        animateNumber(num, val, 550);

        const lbl = document.createElement("span");
        lbl.className = "scoreboard-stat__label";
        lbl.textContent = label;

        stat.appendChild(num);
        stat.appendChild(lbl);
        return stat;
      };

      const div1 = document.createElement("div");
      div1.className = "scoreboard-divider";
      const div2 = document.createElement("div");
      div2.className = "scoreboard-divider";

      scoreboard.appendChild(makeStat(verdict.leftWins, "Model A", colorsA.primary.hex));
      scoreboard.appendChild(div1);
      scoreboard.appendChild(makeStat(verdict.ties, "Ties", "#94a3b8"));
      scoreboard.appendChild(div2);
      scoreboard.appendChild(makeStat(verdict.rightWins, "Model B", colorsB.primary.hex));

      top.appendChild(headline);
      top.appendChild(scoreboard);

      // Tug-of-War Ratio Bar
      const totalScored = Math.max(1, verdict.leftWins + verdict.rightWins + verdict.ties);
      const pctA = Math.round((verdict.leftWins / totalScored) * 100);
      const pctTie = Math.round((verdict.ties / totalScored) * 100);
      const pctB = Math.max(0, 100 - pctA - pctTie);

      const tug = document.createElement("div");
      tug.className = "tug-bar";

      const track = document.createElement("div");
      track.className = "tug-bar__track";

      const segLeft = document.createElement("div");
      segLeft.className = "tug-bar__left";
      segLeft.style.width = "0%";

      const segTie = document.createElement("div");
      segTie.className = "tug-bar__tie";
      segTie.style.width = "0%";

      const segRight = document.createElement("div");
      segRight.className = "tug-bar__right";
      segRight.style.width = "0%";

      track.appendChild(segLeft);
      track.appendChild(segTie);
      track.appendChild(segRight);

      const labels = document.createElement("div");
      labels.className = "tug-bar__labels";
      const lblA = document.createElement("span");
      lblA.textContent = `${laptopA.name}: ${verdict.leftWins} wins`;
      const lblB = document.createElement("span");
      lblB.textContent = `${laptopB.name}: ${verdict.rightWins} wins`;
      labels.appendChild(lblA);
      labels.appendChild(lblB);

      tug.appendChild(track);
      tug.appendChild(labels);

      requestAnimationFrame(() => {
        segLeft.style.width = `${pctA}%`;
        segTie.style.width = `${pctTie}%`;
        segRight.style.width = `${pctB}%`;
      });

      // Category Champion Mini-Cards
      const grid = document.createElement("div");
      grid.className = "champions-grid";

      for (const cat of verdict.categories) {
        const card = document.createElement("div");
        card.className = "champion-pill";

        if (cat.side === "left") {
          card.style.borderColor = `rgba(${colorsA.primary.rgb}, 0.4)`;
        } else if (cat.side === "right") {
          card.style.borderColor = `rgba(${colorsB.primary.rgb}, 0.4)`;
        }

        const kicker = document.createElement("span");
        kicker.className = "champion-pill__kicker";
        kicker.textContent = cat.kicker;

        const winner = document.createElement("span");
        winner.className = "champion-pill__winner";
        winner.textContent = cat.winner;

        const reason = document.createElement("span");
        reason.className = "champion-pill__reason";
        reason.textContent = cat.reason;

        card.appendChild(kicker);
        card.appendChild(winner);
        card.appendChild(reason);
        grid.appendChild(card);
      }

      dom.verdictSection.appendChild(top);
      dom.verdictSection.appendChild(tug);
      dom.verdictSection.appendChild(grid);
    }

    /* ----------------------------------------------------------------------
       Dynamically Generate Comparison Table via Core DOM APIs
       ---------------------------------------------------------------------- */
    function buildDynamicComparisonTable(laptopA, laptopB, results, triggerScan = false) {
      dom.tableMount.replaceChildren();

      if (triggerScan && !prefersReducedMotion) {
        dom.tableStage.classList.remove("scan-active");
        void dom.tableStage.offsetWidth;
        dom.tableStage.classList.add("scan-active");
      }

      // Apply category filter & differences-only toggle using Array.filter + conditions
      const filteredRows = results.filter((row) => {
        const matchesCategory =
          state.specFilter === "all" || row.spec.category === state.specFilter;

        if (!matchesCategory) {
          return false;
        }

        if (state.diffOnly && row.winner === "tie") {
          return false;
        }

        return true;
      });

      if (filteredRows.length === 0) {
        const emptyMsg = document.createElement("div");
        emptyMsg.className = "table-empty-filter";
        emptyMsg.textContent =
          "No differing specifications match this filter. Try toggling off 'Differences only' or selecting 'All Specs'.";
        dom.tableMount.appendChild(emptyMsg);
        return;
      }

      const colorsA = getLaptopColors(laptopA);
      const colorsB = getLaptopColors(laptopB);

      // 1. Create <table>
      const table = document.createElement("table");
      table.id = "comparisonTable";
      table.className = "compare-table";

      // 2. Create <thead> and Header Row
      const thead = document.createElement("thead");
      const headerRow = document.createElement("tr");

      const thFeature = document.createElement("th");
      thFeature.scope = "col";
      thFeature.textContent = "Specification";
      headerRow.appendChild(thFeature);

      const createModelHeader = (laptop, slotLabel, theme) => {
        const th = document.createElement("th");
        th.scope = "col";

        const wrap = document.createElement("div");
        wrap.className = "th-model";

        const badge = document.createElement("span");
        badge.className = "th-model__badge";

        const dot = document.createElement("span");
        dot.className = "th-model__dot";
        dot.style.backgroundColor = theme.primary.hex;
        dot.style.boxShadow = `0 0 8px ${theme.primary.hex}`;

        const slotText = document.createElement("span");
        slotText.textContent = `${slotLabel} • ${theme.tagText}`;

        badge.appendChild(dot);
        badge.appendChild(slotText);

        const nameEl = document.createElement("span");
        nameEl.className = "th-model__name";
        nameEl.textContent = laptop.name;

        wrap.appendChild(badge);
        wrap.appendChild(nameEl);
        th.appendChild(wrap);
        return th;
      };

      headerRow.appendChild(createModelHeader(laptopA, "Model A", colorsA));
      headerRow.appendChild(createModelHeader(laptopB, "Model B", colorsB));

      const thVerdict = document.createElement("th");
      thVerdict.scope = "col";
      thVerdict.textContent = "Advantage / Diff";
      headerRow.appendChild(thVerdict);

      thead.appendChild(headerRow);
      table.appendChild(thead);

      // 3. Create <tbody> and Dynamic Comparison Rows
      const tbody = document.createElement("tbody");
      const animatedBars = [];

      filteredRows.forEach((row, index) => {
        const tr = document.createElement("tr");
        tr.style.setProperty("--row-index", String(index));

        // Feature Name Cell
        const tdFeature = document.createElement("td");
        tdFeature.className = "cell-feature";

        const featureTitle = document.createElement("span");
        featureTitle.className = "feature-title";
        featureTitle.textContent = row.spec.label;

        const featureCat = document.createElement("span");
        featureCat.className = "feature-cat";
        featureCat.textContent = row.spec.categoryLabel;

        tdFeature.appendChild(featureTitle);
        tdFeature.appendChild(featureCat);
        tr.appendChild(tdFeature);

        // Helper for Contender A & Contender B Cells
        const createContenderCell = (side, valueText, isWinner, barPercent) => {
          const td = document.createElement("td");
          td.className = "cell-contender";

          if (isWinner) {
            td.classList.add(side === "left" ? "is-winner-left" : "is-winner-right");
          }

          const valRow = document.createElement("div");
          valRow.className = "cell-value-row";

          const valSpan = document.createElement("span");
          valSpan.className = row.spec.isMono ? "cell-value is-mono" : "cell-value";
          valSpan.textContent = valueText;
          valRow.appendChild(valSpan);

          if (isWinner) {
            const winChip = document.createElement("span");
            winChip.className = `win-chip ${side === "left" ? "win-chip--left" : "win-chip--right"}`;
            winChip.textContent = "WIN";
            valRow.appendChild(winChip);
          }

          td.appendChild(valRow);

          if (row.showBars) {
            const barTrack = document.createElement("div");
            barTrack.className = "metric-bar";

            const barFill = document.createElement("div");
            barFill.className = `metric-bar__fill ${side === "left" ? "metric-bar__fill--left" : "metric-bar__fill--right"}`;
            barTrack.appendChild(barFill);
            td.appendChild(barTrack);

            animatedBars.push({ el: barFill, targetWidth: `${barPercent}%` });
          }

          return td;
        };

        tr.appendChild(
          createContenderCell("left", row.formattedA, row.winner === "left", row.barPercentA)
        );
        tr.appendChild(
          createContenderCell("right", row.formattedB, row.winner === "right", row.barPercentB)
        );

        // Verdict / Edge Cell
        const tdVerdict = document.createElement("td");
        tdVerdict.className = "cell-verdict";

        const pill = document.createElement("span");
        pill.className = "verdict-pill";

        if (row.winner === "left") {
          pill.classList.add("verdict-pill--left");
          pill.textContent = `◀ A: ${row.verdictText}`;
        } else if (row.winner === "right") {
          pill.classList.add("verdict-pill--right");
          pill.textContent = `B ▶: ${row.verdictText}`;
        } else {
          pill.classList.add("verdict-pill--tie");
          pill.textContent = row.verdictText;
        }

        tdVerdict.appendChild(pill);
        tr.appendChild(tdVerdict);

        tbody.appendChild(tr);
      });

      table.appendChild(tbody);
      dom.tableMount.appendChild(table);

      // Animate inline metric bars after table attaches to DOM
      requestAnimationFrame(() => {
        for (const bar of animatedBars) {
          bar.el.style.width = bar.targetWidth;
        }
      });
    }

    /* ----------------------------------------------------------------------
       Render Interactive Quick-Pick Lineup Catalog
       ---------------------------------------------------------------------- */
    function renderCatalog() {
      dom.catalogGrid.replaceChildren();

      const filteredLaptops = laptops.filter((laptop) => {
        if (state.catalogBrand === "ALL") {
          return true;
        }
        return laptop.cpuBrand === state.catalogBrand || laptop.gpuBrand === state.catalogBrand;
      });

      for (const laptop of filteredLaptops) {
        const colors = getLaptopColors(laptop);
        const cpuTheme = BRAND_THEMES[laptop.cpuBrand] || BRAND_THEMES.DEFAULT;
        const gpuTheme = BRAND_THEMES[laptop.gpuBrand] || BRAND_THEMES.DEFAULT;

        const card = document.createElement("article");
        card.className = "catalog-card";
        card.style.setProperty("--card-brand", colors.primary.hex);
        card.style.setProperty("--card-secondary", colors.secondary.hex);

        const top = document.createElement("div");
        top.className = "catalog-card__top";

        const titleWrap = document.createElement("div");
        const cat = document.createElement("div");
        cat.className = "preview-category";
        cat.textContent = laptop.category;

        const title = document.createElement("h3");
        title.className = "catalog-card__title";
        title.textContent = laptop.name;

        titleWrap.appendChild(cat);
        titleWrap.appendChild(title);

        const price = document.createElement("span");
        price.className = "catalog-card__price";
        price.textContent = formatINR(laptop.priceINR);

        top.appendChild(titleWrap);
        top.appendChild(price);

        const specsList = document.createElement("ul");
        specsList.className = "catalog-card__specs";

        const addSpecLine = (text, colorHex) => {
          const li = document.createElement("li");
          const dot = document.createElement("span");
          dot.className = "catalog-card__dot";
          dot.style.backgroundColor = colorHex;
          const span = document.createElement("span");
          span.textContent = text;
          li.appendChild(dot);
          li.appendChild(span);
          specsList.appendChild(li);
        };

        addSpecLine(laptop.cpu, cpuTheme.hex);
        addSpecLine(laptop.gpu, gpuTheme.hex);
        addSpecLine(`${laptop.ramGB} GB RAM • ${laptop.batteryHours}h Battery`, "#94a3b8");

        const actions = document.createElement("div");
        actions.className = "catalog-card__actions";

        const btnA = document.createElement("button");
        btnA.type = "button";
        btnA.className = "slot-assign-btn";
        btnA.textContent = state.leftId === laptop.id ? "✓ In Slot A" : "Set as Model A";
        if (state.leftId === laptop.id) {
          btnA.classList.add("is-assigned-left");
        }
        btnA.addEventListener("click", () => assignFromCatalog("left", laptop.id));

        const btnB = document.createElement("button");
        btnB.type = "button";
        btnB.className = "slot-assign-btn";
        btnB.textContent = state.rightId === laptop.id ? "✓ In Slot B" : "Set as Model B";
        if (state.rightId === laptop.id) {
          btnB.classList.add("is-assigned-right");
        }
        btnB.addEventListener("click", () => assignFromCatalog("right", laptop.id));

        actions.appendChild(btnA);
        actions.appendChild(btnB);

        card.appendChild(top);
        card.appendChild(specsList);
        card.appendChild(actions);
        dom.catalogGrid.appendChild(card);
      }
    }

    function assignFromCatalog(targetSide, laptopId) {
      // Auto-swap cleanly if the chosen laptop is already assigned to the opposite slot
      if (targetSide === "left" && state.rightId === laptopId) {
        state.rightId = state.leftId;
        state.leftId = laptopId;
      } else if (targetSide === "right" && state.leftId === laptopId) {
        state.leftId = state.rightId;
        state.rightId = laptopId;
      } else if (targetSide === "left") {
        state.leftId = laptopId;
      } else {
        state.rightId = laptopId;
      }

      dom.selectLeft.value = state.leftId;
      dom.selectRight.value = state.rightId;
      clearValidationErrors();
      syncAllUI({ triggerScan: true, animateMorph: true });

      document.getElementById("arena").scrollIntoView({ behavior: "smooth", block: "start" });
    }

    /* ----------------------------------------------------------------------
       Validation & Feedback Helpers
       ---------------------------------------------------------------------- */
    function showFeedback(message, variant = "error") {
      dom.formFeedback.textContent = message;
      dom.formFeedback.className = `form-feedback is-visible form-feedback--${variant}`;
    }

    function clearValidationErrors() {
      dom.formFeedback.textContent = "";
      dom.formFeedback.className = "form-feedback";
      dom.selectFieldLeft.classList.remove("is-invalid", "shake");
      dom.selectFieldRight.classList.remove("is-invalid", "shake");
    }

    function triggerFieldShake(fieldEl) {
      fieldEl.classList.remove("shake");
      void fieldEl.offsetWidth;
      fieldEl.classList.add("is-invalid", "shake");
    }

    /* ----------------------------------------------------------------------
       Full UI Synchronization
       ---------------------------------------------------------------------- */
    function syncAllUI(options = {}) {
      const {
        triggerScan = false,
        animateMorph = false,
        leftAnim = "",
        rightAnim = "",
      } = options;

      const laptopA = findLaptopById(state.leftId);
      const laptopB = findLaptopById(state.rightId);

      applySideTheme("left", laptopA);
      applySideTheme("right", laptopB);

      renderPreviewCard(
        dom.previewLeft,
        laptopA,
        "left",
        leftAnim || (animateMorph ? "card-morph" : "")
      );
      renderPreviewCard(
        dom.previewRight,
        laptopB,
        "right",
        rightAnim || (animateMorph ? "card-morph" : "")
      );

      updatePresetActiveState();
      renderCatalog();

      if (laptopA && laptopB && laptopA.id !== laptopB.id) {
        dom.emptyState.classList.add("hidden");
        dom.verdictSection.classList.remove("hidden");
        dom.tableSection.classList.remove("hidden");

        const results = evaluateComparison(laptopA, laptopB);
        renderVerdict(laptopA, laptopB, results);
        buildDynamicComparisonTable(laptopA, laptopB, results, triggerScan);
      } else {
        dom.emptyState.classList.remove("hidden");
        dom.verdictSection.classList.add("hidden");
        dom.tableSection.classList.add("hidden");
        dom.tableMount.replaceChildren();
      }
    }

    /* ----------------------------------------------------------------------
       Subtle 3D Tilt Pointer Tracking on Preview Cards
       ---------------------------------------------------------------------- */
    function attachTiltEffect(cardEl) {
      if (prefersReducedMotion) return;

      cardEl.addEventListener("pointermove", (event) => {
        if (event.pointerType !== "mouse") return;
        const rect = cardEl.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        cardEl.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-2px)`;
      });

      cardEl.addEventListener("pointerleave", () => {
        cardEl.style.transform = "";
      });
    }

    /* ----------------------------------------------------------------------
       Event Listeners
       ---------------------------------------------------------------------- */
    dom.selectLeft.addEventListener("change", () => {
      state.leftId = dom.selectLeft.value;
      clearValidationErrors();

      if (state.leftId && state.rightId && state.leftId === state.rightId) {
        showFeedback(
          "You picked the same laptop in both dropdowns — select another model in Slot B for a fair comparison.",
          "info"
        );
      }

      syncAllUI({ triggerScan: true, leftAnim: "card-morph" });
    });

    dom.selectRight.addEventListener("change", () => {
      state.rightId = dom.selectRight.value;
      clearValidationErrors();

      if (state.leftId && state.rightId && state.leftId === state.rightId) {
        showFeedback(
          "You picked the same laptop in both dropdowns — select another model in Slot A or B for a fair comparison.",
          "info"
        );
      }

      syncAllUI({ triggerScan: true, rightAnim: "card-morph" });
    });

    dom.form.addEventListener("submit", (event) => {
      event.preventDefault();
      clearValidationErrors();

      const leftVal = dom.selectLeft.value;
      const rightVal = dom.selectRight.value;

      if (!leftVal && !rightVal) {
        showFeedback("Please select two laptops from the dropdown menus before comparing.", "error");
        triggerFieldShake(dom.selectFieldLeft);
        triggerFieldShake(dom.selectFieldRight);
        dom.selectLeft.focus();
        return;
      }

      if (!leftVal) {
        showFeedback("Please select Laptop Model A from the left dropdown.", "error");
        triggerFieldShake(dom.selectFieldLeft);
        dom.selectLeft.focus();
        return;
      }

      if (!rightVal) {
        showFeedback("Please select Laptop Model B from the right dropdown.", "error");
        triggerFieldShake(dom.selectFieldRight);
        dom.selectRight.focus();
        return;
      }

      if (leftVal === rightVal) {
        showFeedback(
          "Both dropdowns point to the same laptop. Choose two different models to run a comparison.",
          "error"
        );
        triggerFieldShake(dom.selectFieldRight);
        dom.selectRight.focus();
        return;
      }

      state.leftId = leftVal;
      state.rightId = rightVal;
      syncAllUI({ triggerScan: true, animateMorph: true });

      // Smoothly bring the comparison results into comfortable view if user is scrolled down/mobile
      dom.verdictSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    dom.swapBtn.addEventListener("click", () => {
      dom.swapBtn.classList.remove("is-spinning");
      void dom.swapBtn.offsetWidth;
      dom.swapBtn.classList.add("is-spinning");

      const previousLeft = dom.selectLeft.value;
      const previousRight = dom.selectRight.value;

      state.leftId = previousRight;
      state.rightId = previousLeft;
      dom.selectLeft.value = state.leftId;
      dom.selectRight.value = state.rightId;

      clearValidationErrors();
      syncAllUI({
        triggerScan: true,
        leftAnim: "swap-glide-left",
        rightAnim: "swap-glide-right",
      });
    });

    dom.resetBtn.addEventListener("click", () => {
      state.leftId = "";
      state.rightId = "";
      dom.selectLeft.value = "";
      dom.selectRight.value = "";
      clearValidationErrors();
      syncAllUI();
      dom.selectLeft.focus();
    });

    // Spec Category Filter Pills
    dom.filterPills.addEventListener("click", (event) => {
      const btn = event.target.closest(".filter-pill");
      if (!btn) return;

      state.specFilter = btn.dataset.category;
      dom.filterPills.querySelectorAll(".filter-pill").forEach((pill) => {
        const active = pill === btn;
        pill.classList.toggle("is-active", active);
        pill.setAttribute("aria-selected", String(active));
      });

      const laptopA = findLaptopById(state.leftId);
      const laptopB = findLaptopById(state.rightId);
      if (laptopA && laptopB && laptopA.id !== laptopB.id) {
        buildDynamicComparisonTable(laptopA, laptopB, evaluateComparison(laptopA, laptopB), false);
      }
    });

    // Differences Only Toggle
    dom.diffOnlyToggle.addEventListener("change", () => {
      state.diffOnly = dom.diffOnlyToggle.checked;
      const laptopA = findLaptopById(state.leftId);
      const laptopB = findLaptopById(state.rightId);
      if (laptopA && laptopB && laptopA.id !== laptopB.id) {
        buildDynamicComparisonTable(laptopA, laptopB, evaluateComparison(laptopA, laptopB), false);
      }
    });

    // Catalog Brand Filter Pills
    dom.brandFilterPills.addEventListener("click", (event) => {
      const btn = event.target.closest(".filter-pill");
      if (!btn) return;

      state.catalogBrand = btn.dataset.brand;
      dom.brandFilterPills.querySelectorAll(".filter-pill").forEach((pill) => {
        pill.classList.toggle("is-active", pill === btn);
      });
      renderCatalog();
    });

    /* ----------------------------------------------------------------------
       Initial Boot
       ---------------------------------------------------------------------- */
    populateDropdowns();
    renderPresets();
    dom.selectLeft.value = state.leftId;
    dom.selectRight.value = state.rightId;
    attachTiltEffect(dom.previewLeft);
    attachTiltEffect(dom.previewRight);
    syncAllUI({ triggerScan: true });
  });
}

/* Optional CommonJS export for automated Node verification tests */
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    BRAND_THEMES,
    laptops,
    matchupPresets,
    comparisonSpecs,
    formatINR,
    findLaptopById,
    getLaptopColors,
    compareSingleSpec,
    evaluateComparison,
    computeOverallVerdict,
  };
}
