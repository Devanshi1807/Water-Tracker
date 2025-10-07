document.addEventListener("DOMContentLoaded", function () {
    const mealInput = document.getElementById("meal");
    const caloriesInput = document.getElementById("calories");
    const addMealBtn = document.getElementById("addMeal");
    const viewWaterBtn = document.getElementById("viewWater");
    const totalCaloriesEl = document.getElementById("totalCalories");
    const logoutBtn = document.getElementById("logoutBtn");

    // Retrieve user data
    const userData = JSON.parse(localStorage.getItem("userData"));

    if (!userData) {
        alert("Please login first.");
        window.location.href = "index.html";
        return;
    }

    // Initialize total calories
    let totalCalories = parseFloat(userData.totalCalories) || 0;
    totalCaloriesEl.textContent = totalCalories;

    // Add meal button
    addMealBtn.addEventListener("click", function () {
        const meal = mealInput.value.trim();
        const calories = parseFloat(caloriesInput.value);

        if (meal === "" || isNaN(calories) || calories <= 0) {
            alert("Please enter a valid meal name and calorie value.");
            return;
        }

        totalCalories += calories;
        totalCaloriesEl.textContent = totalCalories;

        // Save updated data
        userData.totalCalories = totalCalories;
        localStorage.setItem("userData", JSON.stringify(userData));

        mealInput.value = "";
        caloriesInput.value = "";
    });

    // View Water Requirement button
    viewWaterBtn.addEventListener("click", function () {
        userData.totalCalories = totalCalories;
        localStorage.setItem("userData", JSON.stringify(userData));
        window.location.href = "water.html";
    });

    // Logout button
    logoutBtn.addEventListener("click", function () {
        localStorage.clear();
        window.location.href = "index.html";
    });
});
