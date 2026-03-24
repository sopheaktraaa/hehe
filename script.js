const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const mainBox = document.getElementById("mainBox");
const area = document.getElementById("buttonArea");

let yesScale = 1;

// Smooth dodge effect
document.addEventListener("mousemove", (e) => {
  const rect = noBtn.getBoundingClientRect();

  const dx = e.clientX - (rect.left + rect.width / 2);
  const dy = e.clientY - (rect.top + rect.height / 2);

  const distance = Math.sqrt(dx * dx + dy * dy);

  // If cursor is close → move button
  if (distance < 120) {
    moveNo();
  }
});

function moveNo() {
  const maxX = area.clientWidth - noBtn.offsetWidth;
  const maxY = area.clientHeight - noBtn.offsetHeight;

  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";

  // Grow YES button
  yesScale += 0.15;
  yesBtn.style.transform = `translate(-70px, -50%) scale(${yesScale})`;
}

// YES clicked → show your gif
yesBtn.addEventListener("click", () => {
  mainBox.innerHTML = `
    <div class="card">
      <h2>YAYYYY ❤️</h2>
      <img src="img/xray.jpg" style="width:260px; border-radius:15px;">
    </div>
  `;
});