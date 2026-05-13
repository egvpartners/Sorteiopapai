const NAMES = ["Glauco", "Amanda", "Paula", "Carlos"];
const ANGLES = {
  Glauco: 45,
  Amanda: 135,
  Paula: 225,
  Carlos: 315,
};

const wheel = document.getElementById("wheel");
const spinButton = document.getElementById("spinButton");
const result = document.getElementById("result");
const cycleInfo = document.getElementById("cycleInfo");
const history = document.getElementById("history");
const sliceByName = new Map(
  [...document.querySelectorAll(".slice")].map((el) => [el.dataset.name, el])
);

let available = [...NAMES];
let used = [];
let rotating = false;
let rotation = 0;

function drawState() {
  cycleInfo.textContent = `Ciclo: ${used.length}/4`;
  history.innerHTML = used.map((name) => `<li>${name}</li>`).join("");
}

function resetCycle() {
  available = [...NAMES];
  used = [];
  sliceByName.forEach((slice) => slice.classList.remove("used"));
  result.textContent = "Novo ciclo iniciado.";
  drawState();
}

function pickName() {
  const idx = Math.floor(Math.random() * available.length);
  const [name] = available.splice(idx, 1);
  used.push(name);
  return name;
}

function rotateTo(name) {
  const centerAngle = ANGLES[name];
  const targetAtTop = (360 - centerAngle) % 360;
  const normalized = ((targetAtTop - (rotation % 360)) + 360) % 360;
  rotation += 1800 + normalized;
  wheel.style.transform = `rotate(${rotation}deg)`;
}

spinButton.addEventListener("click", () => {
  if (rotating) return;
  if (available.length === 0) resetCycle();

  rotating = true;
  spinButton.disabled = true;

  const name = pickName();
  rotateTo(name);

  setTimeout(() => {
    sliceByName.get(name)?.classList.add("used");
    result.textContent = `Resultado: ${name}`;
    drawState();

    rotating = false;
    spinButton.disabled = false;
  }, 3250);
});

drawState();
