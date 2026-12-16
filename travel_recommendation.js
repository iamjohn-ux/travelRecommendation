const btnSearch = document.getElementById("btnSearch");
const btnClear = document.getElementById("btnClear");
const resultDiv = document.getElementById("result");

function makeSceneImage(title, c1, c2, type) {
  let shapes = "";
  if (type === "beach") {
    shapes = `
      <circle cx="650" cy="90" r="45" fill="#fde047"/>
      <path d="M0,220 Q200,190 400,220 T800,220 L800,320 L0,320 Z" fill="#0284c7"/>
      <path d="M0,260 Q250,240 500,265 T800,255 L800,360 L0,360 Z" fill="#fde68a"/>
      <path d="M120,270 Q135,170 155,120" stroke="#78350f" stroke-width="12" fill="none"/>
      <path d="M155,120 Q100,100 70,135 M155,120 Q120,80 95,95 M155,120 Q200,90 230,130 M155,120 Q195,115 215,150" stroke="#15803d" stroke-width="10" stroke-linecap="round" fill="none"/>
    `;
  } else if (type === "temple") {
    shapes = `
      <circle cx="660" cy="85" r="40" fill="#fed7aa"/>
      <rect x="0" y="280" width="800" height="80" fill="#166534"/>
      <polygon points="400,60 320,140 480,140" fill="#b45309"/>
      <polygon points="400,105 280,190 520,190" fill="#d97706"/>
      <polygon points="400,150 230,240 570,240" fill="#b45309"/>
      <rect x="260" y="240" width="280" height="50" fill="#92400e"/>
      <rect x="375" y="245" width="50" height="45" fill="#451a03"/>
    `;
  } else {
    shapes = `
      <circle cx="140" cy="85" r="38" fill="#fef08a"/>
      <rect x="0" y="285" width="800" height="75" fill="#1e293b"/>
      <rect x="110" y="130" width="75" height="155" fill="#334155"/>
      <rect x="210" y="90" width="90" height="195" fill="#475569"/>
      <rect x="330" y="150" width="85" height="135" fill="#334155"/>
      <rect x="445" y="75" width="95" height="210" fill="#64748b"/>
      <rect x="570" y="120" width="85" height="165" fill="#475569"/>
      <rect x="230" y="115" width="15" height="15" fill="#fde047"/><rect x="260" y="115" width="15" height="15" fill="#fde047"/>
      <rect x="465" y="100" width="15" height="15" fill="#fde047"/><rect x="500" y="100" width="15" height="15" fill="#fde047"/>
      <rect x="465" y="135" width="15" height="15" fill="#fde047"/><rect x="500" y="135" width="15" height="15" fill="#fde047"/>
    `;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="360" viewBox="0 0 800 360">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <rect width="800" height="360" fill="url(#g)"/>
    ${shapes}
    <rect x="20" y="295" width="420" height="44" rx="8" fill="rgba(15,23,42,0.75)"/>
    <text x="36" y="324" fill="#ffffff" font-family="Arial, sans-serif" font-size="22" font-weight="bold">${title}</text>
  </svg>`;

  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function searchCondition() {
  const input = document.getElementById("conditionInput").value.trim().toLowerCase();
  resultDiv.innerHTML = "";

  if (!input) {
    resultDiv.innerHTML = "<p style='background:#fff;color:#000;padding:12px;border-radius:6px;'>Please enter a valid keyword (e.g., beach, temple, Australia, Japan).</p>";
    return;
  }

  fetch("travel_recommendation_api.json")
    .then((response) => response.json())
    .then((data) => {
      let matches = [];
      let category = "city";

      if (input.includes("beach")) {
        matches = data.beaches;
        category = "beach";
      } else if (input.includes("temple")) {
        matches = data.temples;
        category = "temple";
      } else if (input.includes("country") || input.includes("countries")) {
        data.countries.forEach((country) => {
          matches.push(...country.cities);
        });
        category = "city";
      } else {
        const matchedCountry = data.countries.find((c) =>
          c.name.toLowerCase().includes(input)
        );
        if (matchedCountry) {
          matches = matchedCountry.cities;
          category = "city";
        }
      }

      const palettes = [
        ["#0ea5e9", "#bae6fd"],
        ["#0284c7", "#7dd3fc"],
        ["#f59e0b", "#fef3c7"],
        ["#6366f1", "#c7d2fe"]
      ];

      if (matches.length > 0) {
        matches.forEach((place, idx) => {
          const [c1, c2] = palettes[idx % palettes.length];
          const imgSrc = makeSceneImage(place.name, c1, c2, category);
          const card = document.createElement("div");
          card.classList.add("result-card");
          card.innerHTML = `
            <img src="${imgSrc}" alt="${place.name}" />
            <div class="result-card-body">
              <h3>${place.name}</h3>
              <p>${place.description}</p>
              <button class="visit-btn">Visit</button>
            </div>
          `;
          resultDiv.appendChild(card);
        });
      } else {
        resultDiv.innerHTML = "<p style='background:#fff;color:#000;padding:12px;border-radius:6px;'>No matching destinations found. Try searching 'beach', 'temple', 'Australia', or 'Japan'.</p>";
      }
    })
    .catch((error) => {
      console.error("Error fetching travel data:", error);
    });
}

function clearResults() {
  document.getElementById("conditionInput").value = "";
  resultDiv.innerHTML = "";
}

btnSearch.addEventListener("click", searchCondition);
btnClear.addEventListener("click", clearResults);
