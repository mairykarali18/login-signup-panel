const slider = document.getElementById("slider");
const goSignup = document.getElementById("goSignup");
const goLogin = document.getElementById("goLogin");

goSignup.addEventListener("click", function () {
  slider.style.transform = "translateX(-420px)";
});

goLogin.addEventListener("click", function () {
  slider.style.transform = "translateX(0)";
});