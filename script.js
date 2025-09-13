document.addEventListener("DOMContentLoaded", () => {
  const searchBtn = document.querySelector(".search-box button");
  const searchInput = document.querySelector(".search-box input");

  searchBtn.addEventListener("click", () => {
    alert("Pesquisando por: " + searchInput.value);
  });
});
