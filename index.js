// Wait for the form submit event
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault(); // prevent reload

  // Get input values
  let name = document.getElementById("name").value.trim();
  let age = document.getElementById("age").value.trim();
  let gender = document.getElementById("gender").value.trim();
  let weight = document.getElementById("weight").value.trim();

  // Validate input
  if (name && age && gender && weight) {
    // Save user info
    localStorage.setItem(
      "userData",
      JSON.stringify({
        name: name,
        age: age,
        gender: gender,
        weight: weight,
      })
    );

    // Redirect to meals page
    window.location.href = "meals.html";
  } else {
    alert("Please fill all fields before continuing.");
  }
});
