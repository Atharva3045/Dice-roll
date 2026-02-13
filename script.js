const diceImage = document.getElementById("dice-image");
const rollBtn = document.getElementById("roll-btn");
const resultText = document.getElementById("result");

const pipLayouts = {
  1: [
    [60, 60]
  ],
  2: [
    [35, 35],
    [85, 85]
  ],
  3: [
    [35, 35],
    [60, 60],
    [85, 85]
  ],
  4: [
    [35, 35],
    [85, 35],
    [35, 85],
    [85, 85]
  ],
  5: [
    [35, 35],
    [85, 35],
    [60, 60],
    [35, 85],
    [85, 85]
  ],
  6: [
    [35, 30],
    [85, 30],
    [35, 60],
    [85, 60],
    [35, 90],
    [85, 90]
  ]
};

function buildDiceFace(faceNumber) {
  const pips = pipLayouts[faceNumber] ?? pipLayouts[1];
  const circles = pips
    .map(
      ([x, y]) =>
        `<circle cx="${x}" cy="${y}" r="8" fill="#111827" />`
    )
    .join("");

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <rect x="4" y="4" width="112" height="112" rx="20" fill="#ffffff" stroke="#d1d5db" stroke-width="6" />
      ${circles}
    </svg>
  `;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const diceFaces = [1, 2, 3, 4, 5, 6].map(buildDiceFace);

function setFace(faceNumber) {
  diceImage.src = diceFaces[faceNumber - 1];
  diceImage.alt = `Dice side ${faceNumber}`;
}

function randomFace() {
  return Math.floor(Math.random() * 6) + 1;
}

setFace(1);

rollBtn.addEventListener("click", () => {
  if (rollBtn.disabled) {
    return;
  }

  rollBtn.disabled = true;
  resultText.textContent = "Rolling...";
  diceImage.classList.add("rolling");

  const rollingInterval = setInterval(() => {
    setFace(randomFace());
  }, 100);

  setTimeout(() => {
    clearInterval(rollingInterval);
    const finalFace = randomFace();
    setFace(finalFace);
    diceImage.classList.remove("rolling");
    resultText.textContent = `You rolled: ${finalFace}`;
    rollBtn.disabled = false;
  }, 2000);
});
