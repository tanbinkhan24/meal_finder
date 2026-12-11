var allMeals = [];
var shownCount = 0;
var searchId = 0;

function connect() {
  var mealtitle = document.getElementById("mealbox").value.trim();
  var message = document.getElementById("message");

  document.getElementById("showarea").textContent = "";
  document.getElementById("showAllBtn").disabled = true;

  allMeals = [];
  shownCount = 0;
  searchId = searchId + 1;
  var currentSearch = searchId;

  if (mealtitle == "") {
    message.textContent = "Please enter a meal name.";
    return;
  }

  message.textContent = "Searching for meals...";

  var url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(mealtitle)}`;

  console.log(url);

  fetch(url)
    .then(res => res.json())
    .then(data => {
      if (currentSearch == searchId) {
        display(data);
      }
    })
    .catch(err => {
      if (currentSearch == searchId) {
        message.textContent = "Could not load meals. Please try again.";
      }
      console.log(err);
    });
}

function display(data) {
  console.log(data);

  var oldcontent = document.getElementById("showarea");
  var message = document.getElementById("message");
  var showAllBtn = document.getElementById("showAllBtn");

  oldcontent.textContent = "";
  allMeals = [];
  shownCount = 0;
  showAllBtn.disabled = true;

  if (data.meals == null || data.meals.length == 0) {
    message.textContent = "No meals found. Try another word.";
    return;
  }

  allMeals = data.meals;

  var wanted = parseInt(document.getElementById("countbox").value);

  if (isNaN(wanted) || wanted < 1) {
    wanted = 1;
  }

  if (wanted > allMeals.length) {
    wanted = allMeals.length;
  }

  addMeals(0, wanted);
  shownCount = wanted;
  updateMessage();
}

function addMeals(start, end) {
  var oldcontent = document.getElementById("showarea");

  for (var i = start + 1; i <= end; i = i + 1) {

    var meal = allMeals[i - 1];
    var newdiv = document.createElement("div");

    newdiv.classList.add("col-md-6", "col-lg-4");

    newdiv.innerHTML = `
      <div class="meal-card">

        <img src="${meal.strMealThumb}" alt="${meal.strMeal}">

        <div class="body">

          <p class="mb-1">
            <b>Meal ID:</b> ${meal.idMeal}
          </p>

          <p class="mb-1">
            <b>Meal name:</b> ${meal.strMeal}
          </p>

          <p class="mb-2">
            <b>Meal title:</b> ${meal.strMeal}
            (${meal.strCategory}, ${meal.strArea})
          </p>

          <p class="mb-1">
            <b>Cooking instruction:</b>
          </p>

          <div class="instructions">
            ${meal.strInstructions}
          </div>

        </div>
      </div>`;

    oldcontent.appendChild(newdiv);
  }
}

function showAll() {
  addMeals(shownCount, allMeals.length);
  shownCount = allMeals.length;
  updateMessage();
}

function updateMessage() {
  var message = document.getElementById("message");
  var showAllBtn = document.getElementById("showAllBtn");

  message.textContent = "Showing " + shownCount +
    " of " + allMeals.length + " meals found.";

  showAllBtn.disabled = (shownCount >= allMeals.length);
}

document.getElementById("mealbox").addEventListener("keydown", function(e) {
  if (e.key === "Enter") {
    connect();
  }
});
