// ========== NAVBAR TOGGLE (for mobile) ==========
document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  toggleBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show"); 
    // adds/removes the "show" class from CSS for mobile menu
  });
});

// ========== RESERVATION FORM HANDLING ==========
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("reservation-form");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // prevent page refresh (static site, no backend yet)

    // Simple form feedback
    alert("🎉 Thank you for your reservation request! We’ll confirm shortly.");

    // Clear the form fields
    form.reset();
  });
});
