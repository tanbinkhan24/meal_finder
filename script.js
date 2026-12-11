var allMeals = [];
var shownCount = 0;

function connect() {
  var mealtitle = document.getElementById("mealbox").value.trim();
  var url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${mealtitle}`;
  console.log(url);
  fetch(url)
    .then(res => res.json())
    .then(data => display(data))
    .catch(err => {
      document.getElementById("message").textContent = "Could not load data. Check your internet connection.";
      console.log(err);
    });
}

function display(data) {
  console.log(data);
  var oldcontent = document.getElementById("showarea");
  var message = document.getElementById("message");
  var showAllBtn = document.getElementById("showAllBtn");

  oldcontent.textContent = "";
  window.scrollTo(0, 0);
  allMeals = [];
  shownCount = 0;
  showAllBtn.disabled = true;
  if (data.meals === null) {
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
