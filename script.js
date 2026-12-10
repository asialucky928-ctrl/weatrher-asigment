const seasons = {
  summer: {
     badge: "Season ",
    title: "Summer",
    description: "Sunny, warm, and bright days. Great time for light cotton clothes, sunglasses, and cold drinks.",
    bgClass: "summer",
    image: "https://i.pinimg.com/originals/af/fa/85/affa851587eb5c9b9c4bf8b169455e6e.gif"
  
} ,
  winter: {
    badge: "Season ",
    title: "Summer",
   description: "Cool, breezy, and golden days. Great time for light jackets, falling leaves, and warm tea.",
    bgClass: "winter",
    image: "https://i.pinimg.com/originals/86/1c/9b/861c9b6767cc7a06c790c4fd16661c92.gif"
  
} ,

autumn: {
    badge: "Season ",
    title: "Autumn",
    description: "Chilly, crisp, and cozy days. Great time for warm sweaters, blankets, and hot coffee.",
    bgClass: "autumn",
    image: "https://i.pinimg.com/originals/01/25/2c/01252c16740f635b9579ebf16a3d4c87.gif"
  
},
  spring: {
    badge: "Season ",
    title: "Spring",
       description: "Mild, pleasant weather with blooming flowers and fresh green leaves everywhere.",
    bgClass: "spring",
    image: "https://ecards.joliecarte.com/app/010/005/10005633/spring-is-in-the-air-greeting-card.gif"
  },
  
};

const promptForm = document.getElementById("promptForm");
const weatherInput = document.getElementById("weatherInput");
const promptError = document.getElementById("promptError");
const cancelBtn = document.getElementById("cancelBtn");

const weatherCard = document.getElementById("weatherCard");
const weatherImg = document.getElementById("weatherImg");
const seasonBadge = document.getElementById("seasonBadge");
const seasonTitle = document.getElementById("seasonTitle");
const seasonDesc = document.getElementById("seasonDesc");

function showSeason(key) {
  const data = seasons[key];
  if (!data) return;

  document.body.className = data.bgClass;
  weatherImg.src = data.image;
  weatherImg.alt = `${data.title} weather illustration`;
  seasonBadge.textContent = data.badge;
  seasonTitle.textContent = data.title;
  seasonDesc.textContent = data.description;

  promptError.textContent = "";
  weatherCard.classList.remove("hidden");
}

promptForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const choice = weatherInput.value.trim().toLowerCase();

  if (choice === "1" || choice === "summer") {
    showSeason("summer");
  } else if (choice === "2" || choice === "winter") {
    showSeason("winter");
  } else if (choice === "3" || choice === "autumn") {
    showSeason("autumn");
  } else if (choice === "4" || choice === "spring") {
    showSeason("spring");
  } else {
    promptError.textContent = "Please enter Summer, Winter, Autumn, Spring (or 1, 2, 3, 4).";
    weatherInput.focus();
  }
});

cancelBtn.addEventListener("click", () => {
  weatherInput.value = "";
  promptError.textContent = "";
  weatherCard.classList.add("hidden");
  document.body.className = "";
  weatherInput.focus();
});

window.addEventListener("DOMContentLoaded", () => {
  weatherInput.focus();
});