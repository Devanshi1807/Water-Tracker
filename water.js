document.addEventListener("DOMContentLoaded", function () {
    const waterIntakeEl = document.getElementById("waterIntake");
    const userNameEl = document.getElementById("userName");
    const userAgeEl = document.getElementById("userAge");
    const userGenderEl = document.getElementById("userGender");
    const userWeightEl = document.getElementById("userWeight");
    const totalCaloriesEl = document.getElementById("totalCalories");
    const logoutBtn = document.getElementById("logoutBtn");

    // Retrieve user data from localStorage
    const userData = JSON.parse(localStorage.getItem("userData"));

    if (!userData) {
        alert("Please login first.");
        window.location.href = "index.html";
        return;
    }

    // Extract details
    const { name, age, gender, weight, totalCalories } = userData;

    // Display user details
    userNameEl.textContent = name || "-";
    userAgeEl.textContent = age || "-";
    userGenderEl.textContent = gender || "-";
    userWeightEl.textContent = weight || "-";
    totalCaloriesEl.textContent = totalCalories || 0;

    // Function to calculate water requirement
    function calculateWaterRequirement(calories, weight) {
        // 1 ml of water per kcal + 35 ml per kg
        const waterFromCalories = (calories * 1) / 1000; // in liters
        const waterFromWeight = (weight * 35) / 1000;    // in liters
        return (waterFromCalories + waterFromWeight).toFixed(2);
    }

    // Calculate and show result
    const totalWater = calculateWaterRequirement(totalCalories || 0, weight || 0);
    waterIntakeEl.textContent = totalWater;

    // Logout functionality
    logoutBtn.addEventListener("click", function () {
        localStorage.clear();
        window.location.href = "index.html";
    });
});
