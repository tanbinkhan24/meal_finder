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
