
document.addEventListener("DOMContentLoaded", () => {

  // Set minimum travel date to today
  const today = new Date().toISOString().split("T")[0];

  const startDate = document.getElementById("startDate");
  const endDate = document.getElementById("endDate");

  if (startDate) startDate.min = today;

  if (startDate && endDate) {
    startDate.addEventListener("change", () => {
      endDate.min = startDate.value;

      if (endDate.value && endDate.value <= startDate.value) {
        endDate.value = "";
      }
    });
  }

  // Trip planner
  const tripForm = document.getElementById("tripForm");

  if (tripForm) {
    tripForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const destination =
        document.getElementById("destination").value.trim();

      const start = document.getElementById("startDate").value;
      const end = document.getElementById("endDate").value;

      const travelers =
        Number(document.getElementById("travelers").value);

      if (!destination || !start || !end) {
        alert("Please complete all trip details.");
        return;
      }

      const startDay = new Date(start + "T00:00:00");
      const endDay = new Date(end + "T00:00:00");

      if (endDay <= startDay) {
        alert("Return date must be after departure date.");
        return;
      }

      const days = Math.round(
        (endDay - startDay) / (1000 * 60 * 60 * 24)
      );

      const result = document.getElementById("tripResult");

      result.innerHTML = `
        <h3>🎉 Your Trip Details</h3>
        <p><strong>Destination:</strong> ${escapeHTML(destination)}</p>
        <p><strong>Departure:</strong> ${start}</p>
        <p><strong>Return:</strong> ${end}</p>
        <p><strong>Duration:</strong> ${days} days</p>
        <p><strong>Travelers:</strong> ${travelers}</p>
        <p>Your trip details are ready. Connect an AI API
        to generate a personalized itinerary.</p>
      `;

      result.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    });
  }

  // Budget calculator
  const budgetButton = document.querySelector(
    ".budget-calculator button"
  );

  if (budgetButton) {
    budgetButton.addEventListener("click", calculateBudget);
  }

  // Mobile menu
  const navbar = document.querySelector(".navbar");
  const nav = document.querySelector(".navbar nav");

  if (navbar && nav) {
    const menuButton = document.createElement("button");

    menuButton.className = "menu-toggle";
    menuButton.innerHTML = "☰";
    menuButton.setAttribute("aria-label", "Toggle navigation");

    navbar.insertBefore(menuButton, nav);

    menuButton.addEventListener("click", () => {
      nav.classList.toggle("active");

      menuButton.innerHTML =
        nav.classList.contains("active") ? "✕" : "☰";
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuButton.innerHTML = "☰";
      });
    });
  }

  // Smooth scrolling
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));

      if (target) {
        e.preventDefault();

        target.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });

  // Footer year
  const copyright = document.querySelector(".copyright");

  if (copyright) {
    copyright.textContent =
      `© ${new Date().getFullYear()} TripMate AI. All rights reserved.`;
  }

});


// Budget calculator
function calculateBudget() {

  const people = Number(
    document.getElementById("people").value
  );

  const dailyCost = Number(
    document.getElementById("dailyCost").value
  );

  const days = Number(
    document.getElementById("days").value
  );

  const result = document.getElementById("budgetResult");

  if (
    !Number.isInteger(people) ||
    !Number.isInteger(days) ||
    people < 1 ||
    days < 1 ||
    !Number.isFinite(dailyCost) ||
    dailyCost < 0
  ) {
    alert("Please enter valid budget details.");
    return;
  }

  const total = people * dailyCost * days;

  result.innerHTML = `
    <p>👥 Travelers: <strong>${people}</strong></p>
    <p>📅 Duration: <strong>${days} days</strong></p>
    <p>💰 Estimated Budget:</p>
    <h2>₹${total.toLocaleString("en-IN")}</h2>
    <small>Estimated amount based on your daily cost.</small>
  `;
}


// Prevent HTML injection
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}
