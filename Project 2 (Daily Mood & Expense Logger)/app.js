function upUi() {
  let nam = document.getElementById("name").value;
  //   nam = "Mohsin";
  let tabName = document.getElementById("tabName");
  tabName.innerText = nam;

  let mood = document.getElementById("mood").value;
  let tabMood = document.getElementById("tabMood");
  tabMood.innerText = mood;

  let cab = Number(document.getElementById("cab").value);
  let lunch = Number(document.getElementById("lunch").value);
  let snacks = Number(document.getElementById("snacks").value);
  //   cab = 5;
  //   lunch = 5;
  //   snacks = 5;
  let totalSpent = `${cab + lunch + snacks}`;

  budget = 1000;
  let tabDailyBudget = document.getElementById("tabDailyBudget");
  tabDailyBudget.innerText = `$${budget}`;

  let tabTotalSpent = document.getElementById("tabTotalSpent");
  tabTotalSpent.innerHTML = `$${totalSpent}`;

  let remaining = budget - totalSpent;
  let tabRemaining = document.getElementById("tabRemaining");
  tabRemaining.innerHTML = `$${remaining}`;

  switch(mood){
    case "Happy":
      alert("😊 Great day! Keep it up.");
      break;
    case "Sad":
      alert("😢 Hope tomorrow feels better.");
      break;
    case "Stressed":
      alert("😔 Take care! Try to relax and spend wisely.");
      break;
    case "Neutral":
      alert("🙂 Stay balanced and mindful.");
      break;
  }

}
