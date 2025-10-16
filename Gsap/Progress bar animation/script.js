document.addEventListener("DOMContentLoaded", () => {
  let bars = document.querySelectorAll(".bar span");

  bars.forEach(bar => {
    let percent = bar.getAttribute("data-percent");
    setTimeout(() => {
      bar.style.width = percent + "%";
    }, 500);
  });
});
