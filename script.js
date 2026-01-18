const directions = {
  "gv naidu hall": [
    "Start from the Main Gate.",
    "Go straight to APJ Block main entrance.",
    "Enter and turn left on the ground floor — You’ve reached GV Naidu Hall!"
  ],
  "library": [
    "From Main Gate, go straight to APJ Block.",
    "Enter and go straight — Library is on the ground floor."
  ],
  "main office": [
    "Enter APJ Block from main entrance.",
    "Go to the first floor — You’ll find the Main Office there."
  ],
  "principal room": [
    "Enter APJ Block.",
    "Go to the first floor.",
    "Right of Main Office — Principal Room."
  ],
  "coe office": [
    "Enter APJ Block.",
    "Take right corridor — You’ll find the COE Office."
  ],
  "tlc office": [
    "Enter APJ Block.",
    "Take right corridor, go straight — TLC Office will be at the end."
  ],
  "canteen": [
    "From APJ entrance, take left.",
    "Go straight and then take left again — You’ll reach the Canteen."
  ],
  "admission block": [
    "Go towards the Canteen.",
    "Above the Canteen is the Admission Block."
  ],
  "gym": [
    "Above the Admission Block — You’ll find the Gym."
  ],
  "guest room": [
    "Above the Gym — Guest Room is located there."
  ],
  "rk block": [
    "From APJ, take left and walk straight.",
    "Take the second right and then one left — You’ve reached RK Block."
  ],
  "ai lab": [
    "Go to RK Block, third floor.",
    "Facing north, take left — You’ve reached AI Lab."
  ],
  "iq lab": [
    "Go to RK Block, third floor.",
    "Facing north, go straight, then left — You’ve reached IQ Lab."
  ],
  "data sphere lab": [
    "Go to RK Block, third floor.",
    "Facing north, take right — Data Sphere Lab is there."
  ],
  "boys hostel": [
    "From Canteen, go straight — You’ll reach Boys Hostel."
  ],
  "girls hostel": [
    "From APJ Block, go straight and turn right — Girls Hostel is there."
  ],
  "shed": [
    "From APJ Block, go straight, take one right — You’ll reach the Shed area."
  ],
  "cafe": [
    "From Shed, go straight — You’ll reach the Café.",
    "Or from APJ, go straight and turn left — Café is there."
  ],
  "watchman room": [
    "From Main Gate, take left — You’ll see the Watchman Room."
  ],
  "parking": [
    "From Main Gate, take right — Parking area is there."
  ]
};

// ✅ Smart destination logic
function getDirections(input) {
  input = input.toLowerCase().trim();

  // APJ Room Detection (e.g., apj101, apj202, apj312)
  if (/^apj1\d{2}$/i.test(input)) {
    return ["Enter APJ Block.", "Go to the first floor — You’ve reached your destination."];
  } else if (/^apj2\d{2}$/i.test(input)) {
    return ["Enter APJ Block.", "Go to the second floor — You’ve reached your destination."];
  } else if (/^apj3\d{2}$/i.test(input)) {
    return ["Enter APJ Block.", "Go to the third floor — You’ve reached your destination."];
  }

  // RK Room Detection (e.g., rk101, rk203, rk315)
  if (/^rk1\d{2}$/i.test(input)) {
    return [
      "From APJ Block, take left and walk straight.",
      "Take the second right and then one left to reach RK Block.",
      "Go to the first floor — You’ve reached your destination."
    ];
  } else if (/^rk2\d{2}$/i.test(input)) {
    return [
      "From APJ Block, take left and walk straight.",
      "Take the second right and then one left to reach RK Block.",
      "Go to the second floor — You’ve reached your destination."
    ];
  } else if (/^rk3\d{2}$/i.test(input)) {
    return [
      "From APJ Block, take left and walk straight.",
      "Take the second right and then one left to reach RK Block.",
      "Go to the third floor — You’ve reached your destination."
    ];
  }

  // Named locations
  return directions[input] || null;
}

// ✅ Page Loader
document.addEventListener("DOMContentLoaded", () => {
  const destination = localStorage.getItem("destination")?.toLowerCase();
  const title = document.getElementById("destinationTitle");
  const stepsDiv = document.getElementById("steps");

  const steps = getDirections(destination);

  if (!steps) {
    title.textContent = "❌ Destination not found";
    stepsDiv.innerHTML = "<p>Please go back and enter a valid room name.</p>";
    return;
  }

  title.textContent = "📍 Directions to " + destination.toUpperCase();

  // Animate each step
  let delay = 0;
  steps.forEach((step, index) => {
    setTimeout(() => {
      const stepDiv = document.createElement("div");
      stepDiv.classList.add("step-card");
      stepDiv.innerHTML = `<span class="step-number">${index + 1}</span> ${step}`;
      stepsDiv.appendChild(stepDiv);
    }, delay);
    delay += 1000; // 1s delay per step
  });
});
