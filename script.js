const city = document.getElementById("city");
const country = document.getElementById("country");
const unit = document.getElementById("unit");
const temperature = document.getElementById("temperature");
const feelsLike = document.getElementById("feelsLike");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const errorText = document.getElementById("errorText");
const cardsGrid = document.getElementById("cardsGrid");

let cards = JSON.parse(localStorage.getItem("weatherCards")) || [];

function saveCards() {
  localStorage.setItem("weatherCards", JSON.stringify(cards));
}

function timeAgo(dateString) {
  const diff = Math.floor((Date.now() - new Date(dateString)) / 60000);
  return diff <= 0 ? "just now" : `${diff} min ago`;
}

function getConditionIcon(cond = "") {
  const c = cond.toLowerCase();
  if (c.includes("rain")) return "🌧️";
  if (c.includes("cloud")) return "☁️";
  if (c.includes("sun")) return "☀️";
  if (c.includes("haze") || c.includes("fog")) return "🌫️";
  if (c.includes("snow")) return "❄️";
  return "🌞";
}

function renderCards() {
  // If there are no cards, don't show anything at all
  if (cards.length === 0) {
    cardsGrid.innerHTML = "";
    return;
  }

  // Otherwise, render the cards
  cardsGrid.innerHTML = cards
    .map(
      (card) => `
    <div class="weather-card">
      <div class="card-header">
        <h2>${card.city}, ${card.country || ""}</h2>
        <button class="remove-btn" onclick="removeCard(${card.id})">✕</button>
      </div>
      <div class="condition-icon">${getConditionIcon(card.condition)}</div>
      <div class="temperature">${Math.round(card.temperature || 0)} ${
        card.unit
      }</div>
      <p class="condition-text">${card.condition || ""}</p>
      <div class="details">
        <p>Feels like: ${card.feelsLike || "-"} ${card.unit}</p>
        <p>Humidity: ${card.humidity || "-"}%</p>
        <p>Wind: ${card.wind || "-"} km/h</p>
        <p class="updated">Updated ${timeAgo(card.lastUpdated)}</p>
      </div>
    </div>
  `
    )
    .join("");
}

function addCard() {
  const data = {
    id: Date.now(),
    city: city.value.trim(),
    country: country.value.trim(),
    unit: unit.value,
    temperature: temperature.value,
    feelsLike: feelsLike.value,
    condition: condition.value,
    humidity: humidity.value,
    wind: wind.value,
    lastUpdated: new Date().toISOString(),
  };

  if (!data.city) {
    errorText.textContent = "City name is required.";
    return;
  }
  if (
    (data.temperature && isNaN(data.temperature)) ||
    (data.feelsLike && isNaN(data.feelsLike)) ||
    (data.humidity && isNaN(data.humidity)) ||
    (data.wind && isNaN(data.wind))
  ) {
    errorText.textContent = "Please enter valid numeric values.";
    return;
  }

  cards.push(data);
  saveCards();
  renderCards();

  // Reset form
  [city, country, temperature, feelsLike, condition, humidity, wind].forEach(
    (input) => (input.value = "")
  );
  unit.value = "°C";
  errorText.textContent = "";
}

function removeCard(id) {
  cards = cards.filter((c) => c.id !== id);
  saveCards();
  renderCards();
}

function clearAll() {
  if (confirm("Are you sure you want to clear all cards?")) {
    cards = [];
    saveCards();
    renderCards();
  }
}

addBtn.addEventListener("click", addCard);
clearBtn.addEventListener("click", clearAll);
renderCards();
