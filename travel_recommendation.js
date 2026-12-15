const btnSearch = document.getElementById("btnSearch");
const btnClear = document.getElementById("btnClear");
const resultDiv = document.getElementById("result");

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

      // Check beach / beaches
      if (input.includes("beach")) {
        matches = data.beaches;
      }
      // Check temple / temples
      else if (input.includes("temple")) {
        matches = data.temples;
      }
      // Check country / countries or specific country name
      else if (input.includes("country") || input.includes("countries")) {
        data.countries.forEach((country) => {
          matches.push(...country.cities);
        });
      } else {
        const matchedCountry = data.countries.find((c) =>
          c.name.toLowerCase().includes(input)
        );
        if (matchedCountry) {
          matches = matchedCountry.cities;
        }
      }

      if (matches.length > 0) {
        matches.forEach((place) => {
          const card = document.createElement("div");
          card.classList.add("result-card");
          card.innerHTML = `
            <img src="${place.imageUrl}" alt="${place.name}" />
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
