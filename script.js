const API_URL =
  "https://frontend-trainee-api.sakditach-t.workers.dev/api/submit";

// Get form element
const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
  console.log("Form submitted.");
  e.preventDefault();
  // Get user form data
  const formData = new FormData(form);
  // Convert formData to JSON
  const json = Object.fromEntries(Array.from(formData.entries()));
  submitToApi(json);
});

/**
 * Task 2: Send JSON data to an API, check the status,
 * and show submit status with alert.
 */
function submitToApi(json) {
  // WRITE YOUR CODE HERE
  console.log("Form JSON", json);
}

console.log("JS is loaded.");
