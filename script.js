const setNameBtn = document.getElementById("setNameBtn");
const petNameInput = document.getElementById("petName");
const controls = document.getElementById("controls");
const petTitle = document.getElementById("petTitle");
const petImage = document.getElementById("petImage");
const log = document.getElementById("log");

let petName = "";
function updateLog(message) {
  log.textContent = message;
  log.style.animation = "fadeIn 0.5s ease";
}

function animatePet() {
  petImage.style.transform = "scale(1.1)";
  setTimeout(() => (petImage.style.transform = "scale(1)"), 300);
}

function changePetImage(src, resetAfter = true) {
  petImage.src = src;
}

// Name Setup
setNameBtn.addEventListener("click", () => {
  const name = petNameInput.value.trim();
  if (!name) return updateLog("⚠️ Please enter your pet's name!");
  petName = name;
  controls.classList.remove("hidden");
  petTitle.textContent = `🐶 Meet ${petName}!`;
  updateLog(`What would you like to do with ${petName}?`);
  document.querySelector(".pet-setup").classList.add("hidden");
});

//Handle Button Action
document.addEventListener("click", async (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn || !petName) return;
  const action = btn.dataset.action;

  animatePet();


  switch (action) {
    case "feed":
      changePetImage("molly-rabbit.webp");
      break;
    case "play":
      changePetImage("play.webp");
      break;
    case "sleep":
      changePetImage("sleep.webp");
      break;
    case "status":
      changePetImage("statuts.webp", false);
      break;
    case "exit":
      changePetImage("by.webp", false);
      break;
  }

  // --- Send action to backend ---
  try {
    const response = await fetch("/api/action", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: petName, action }),
    });

    if (!response.ok) throw new Error("Server error");
    const data = await response.json();
    updateLog(data.message || `Action '${action}' completed.`);
  } catch (error) {
    console.error(error);
    updateLog("⚠️ Unable to connect to the server.");
  }
});






// const setNameBtn = document.getElementById("setNameBtn");
// const petNameInput = document.getElementById("petName");
// const controls = document.getElementById("controls");
// const petTitle = document.getElementById("petTitle");
// const petImage = document.getElementById("petImage");
// const log = document.getElementById("log");

// let petName = "";

// function updateLog(message) {
//   log.textContent = message;
//   log.style.animation = "fadeIn 0.4s ease";
// }

// function animatePet() {
//   petImage.style.transform = "scale(1.1)";
//   setTimeout(() => (petImage.style.transform = "scale(1)"), 300);
// }

// setNameBtn.addEventListener("click", () => {
//   const name = petNameInput.value.trim();
//   if (!name) return updateLog("Please enter your pet's name!");
//   petName = name;
//   controls.classList.remove("hidden");
//   petTitle.textContent = `🐱 Meet ${petName}!`;
//   updateLog(`what you wanna to do with ${petName}`);
// });

// document.addEventListener("click", async (e) => {
//   const btn = e.target.closest("button[data-action]");
//   if (!btn || !petName) return;
//   const action = btn.dataset.action;
//   animatePet();

//   try {
//     const response = await fetch("/api/action", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ name: petName, action }),
//     });
//     const data = await response.json();
//     updateLog(data.message);
//   } catch {
//     updateLog("⚠️ Unable to connect to the server.");
//   }
// });
