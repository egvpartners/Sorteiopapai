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

let audioCtx;
let spinOsc;
let spinGain;

function startSpinSound() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  if (!audioCtx) audioCtx = new AudioContext();
  if (audioCtx.state === "suspended") audioCtx.resume();

  spinOsc = audioCtx.createOscillator();
  spinGain = audioCtx.createGain();

  spinOsc.type = "sawtooth";
  spinOsc.frequency.setValueAtTime(180, audioCtx.currentTime);
  spinOsc.frequency.exponentialRampToValueAtTime(70, audioCtx.currentTime + 3.2);

  spinGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
  spinGain.gain.exponentialRampToValueAtTime(0.06, audioCtx.currentTime + 0.08);
  spinGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 3.2);

  spinOsc.connect(spinGain);
  spinGain.connect(audioCtx.destination);
  spinOsc.start();
}

function stopSpinSound() {
  if (!audioCtx || !spinOsc || !spinGain) return;

  const now = audioCtx.currentTime;
  spinGain.gain.cancelScheduledValues(now);
  spinGain.gain.setValueAtTime(Math.max(spinGain.gain.value, 0.0001), now);
  spinGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

  spinOsc.stop(now + 0.1);
  spinOsc = null;
  spinGain = null;
}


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
  startSpinSound();
  rotateTo(name);

  setTimeout(() => {
    stopSpinSound();
    sliceByName.get(name)?.classList.add("used");
    result.textContent = `Resultado: ${name}`;
    drawState();

    rotating = false;
    spinButton.disabled = false;
  }, 3250);
});

drawState();
