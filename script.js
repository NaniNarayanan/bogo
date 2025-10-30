function selectBox(element) {
  document.querySelectorAll(".offer-box").forEach(box => {
    box.classList.remove("active");
    box.querySelector("input").checked = false;
  });
  element.classList.add("active");
  element.querySelector("input").checked = true;
}
