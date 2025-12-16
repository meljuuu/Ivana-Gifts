document.addEventListener("DOMContentLoaded", function () {
  const giftWrapper = document.querySelector(".bbg-gift-wrapper");

  if (giftWrapper) {
    giftWrapper.addEventListener("click", function () {
      this.classList.toggle("bbg-opened");
    });
  }
});
