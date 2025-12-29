console.log("JS is connected");
const buttons = document.querySelectorAll(".rating-btn")
const submitButton = document.getElementById("submit")
const mainBox = document.getElementById("mainBox")
const thankYou = document.getElementById("thank-you-state")
const ratingValue = document.getElementById("selected-rating")

let selectedRating = null;
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedRating = button.textContent;
    buttons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
  });
});
submitButton.addEventListener("click", () => {
  if (selectedRating === null) {
    alert("Please select rating");
  }
ratingValue.textContent = selectedRating;
  mainBox.style.display = "none";
  thankYou.style.display = "block";
});