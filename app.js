const searchInput = document.getElementById("searchInput");

const cards = document.querySelectorAll(".mentor-card");

searchInput.addEventListener("input", function () {
  const searchValue = searchInput.value.toLowerCase();

  cards.forEach(function (card) {
    const text = card.innerText.toLowerCase();

    if (text.includes(searchValue)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});