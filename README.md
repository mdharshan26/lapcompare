Event Name: SHADOWCODE 2026 [Night Edition]

Team No: 8  
Team members:  
1.] 26CS039 - Chicson A [CSE]  
2.] 26CS054 - Dharshan M [CSE]  
3.] 26CS043 - Darsan NG [CSE]  
4.] 26CS022 - Aswanth KN [CSE]

---

# LapCompare — Dynamic Laptop Comparison Page

An interactive, responsive laptop comparison web application built with **HTML5**, **CSS3**, and **Vanilla JavaScript**, featuring dynamic silicon/GPU brand color theming (**NVIDIA Green**, **AMD Red**, **Intel Blue**, **Apple Titanium**, **Snapdragon Violet**), animated UI transitions, and live DOM comparison tables.

## Core JavaScript Concepts Implemented

1. **Form & Dropdown Menus (`<form>` + `<select>`)**
   - `#compareForm` hosts two dynamically populated `<select>` dropdowns (`#laptopOneSelect` & `#laptopTwoSelect`) grouped via `<optgroup>`.
   - Includes friendly inline validation (empty selection or duplicate laptop warnings), one-click swap (`⇄`), quick matchup presets, and reset controls.
2. **JavaScript Arrays**
   - `laptops` array storing 10 flagship and popular laptop specifications.
   - `comparisonSpecs` array defining comparison metrics, units, formatting helpers, and evaluation rules (`higherIsBetter`, `lowerIsBetter`, `infoOnly`).
   - `matchupPresets` array powering curated one-click comparisons.
3. **Conditional Statements (`if / else if / else`)**
   - Evaluates spec winners, calculates exact deltas (`₹1,35,000 cheaper`, `+16 GB more RAM`, `+4.0 hrs longer`), computes category champions (Raw Performance, Battery & Portability, Value Efficiency), and resolves authentic brand color themes.
4. **Dynamic DOM Manipulation**
   - Uses `document.createElement()`, `document.createElementNS()`, `appendChild()`, `replaceChildren()`, `classList`, and CSS custom properties to dynamically build the `<table id="comparisonTable">`, live SVG preview cards, verdict scoreboard, and filterable hardware lineup.

## Project Structure

```text
lapcompare/
├── index.html   # Semantic HTML5 layout & comparison form
├── styles.css   # Glassmorphic dark UI, brand CSS variables & motion animations
├── app.js       # Laptop data arrays, conditional logic & dynamic DOM engine
└── README.md    # Project documentation
```

## How to Run

- **Direct Open:** Double-click `index.html` (or open it in any modern browser — no build step or dependencies required).
- **Local Server (optional):**
  ```bash
  npx serve .
  ```
