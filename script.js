const button = document.getElementById("surpriseBtn");
const message = document.getElementById("surprise");
button.addEventListener("click", () => {
  const opened = message.classList.toggle("show");
  button.innerHTML = opened ? 'pesan kecil untuk kamu <span>♡</span>' : 'ada satu pesan lagi <span>↗</span>';
});