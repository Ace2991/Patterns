const canvas = document.createElement('canvas');
const ctx = canvas.getContext('2d');
const hue =     120;
let baseW = 120;
const light = {
  bright: 70,
  dim: 50,
  shadow: 30
}
const orArr = [378, 0, -378, -378, 0, 378];
document.body.appendChild(canvas);

const lightnessScheme = [
  [light.shadow, light.shadow, light.bright, light.dim],
  [light.shadow, light.shadow, light.dim, light.bright],
  [light.shadow, light.dim, light.dim, light.bright],
  [light.bright, light.shadow, light.bright, light.dim],
  [light.bright, light.dim, light.bright, light.shadow],
  [light.bright, light.dim, light.dim, light.shadow],
];

const setCanvasSize = () => {
  canvas.width = window.innerWidth > window.innerHeight ? window.innerWidth : window.innerHeight;
  canvas.height = window.innerWidth > window.innerHeight ? window.innerWidth : window.innerHeight;
};

const tesseracts = (length) => {
  const segW = length / 6;
  ctx.save()
  ctx.translate(canvas.width * -0.5, canvas.height * -0.5)
  ctx.rotate((30 * Math.PI) / 180);
  const startY = canvas.height * -0.5;
  const numberOfRep = Math.floor((window.innerWidth > window.innerHeight ? window.innerWidth : window.innerHeight) / (length * 0.2) + 1);
  const height = length * Math.cos(Math.PI / 6);
  const halfLength = length * 0.5;
  let orIter = 0;
  let lightIter = 0;

  for (let i = 0; i < numberOfRep; i++) {
    for (let j = 0; j < numberOfRep; j++) {
      const isEvenRow = j % 2 === 0;
      const isEvenCol = i % 2 === 0;
      const originS = [
        length + startY + j * height,
        length * 0.71 + startY + j * height,
      ];
      const originY = isEvenCol
        ? originS[isEvenRow ? 0 : 1]
        : originS[isEvenRow ? 1 : 0];
      const angle = isEvenCol ? (isEvenRow ? 0 : 180) : isEvenRow ? 180 : 0;
      const originX = halfLength * i;
      const innerOrientation = isEvenRow ? orArr[orIter] : orArr[orIter] * -1
      const lightness = isEvenRow ? lightnessScheme[lightIter] : lightnessScheme[lightIter > 2 ? lightIter - 3 : lightIter + 3]
      const hOff = height / 3;
      const sOff = segW * 0.15;
      const sMult = segW * 0.58
      const sMultS = segW * 1.58
    
      for (let i = 0; i <= 2; i++) {
        ctx.save();
        ctx.fillStyle = `hsl(${hue}, 50%, ${lightness[i]}%)`;
        ctx.translate(originX, originY);
        ctx.rotate(((120 * i + angle) * Math.PI) / 180);
        ctx.beginPath();
        if (angle === 0) {
          ctx.moveTo(halfLength * -1 + segW + sOff, hOff);
          ctx.lineTo(halfLength, hOff);
          ctx.lineTo(halfLength - sMult, hOff - segW);
          ctx.lineTo(
            halfLength * -1 + sMultS + sOff,
            hOff - segW
          );
        } else {
          ctx.moveTo(halfLength * -1, hOff);
          ctx.lineTo(halfLength - segW - sOff, hOff);
          ctx.lineTo(
            halfLength - sMultS - sOff,
            hOff - segW
          );
          ctx.lineTo(halfLength * -1 + sMult, hOff - segW);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    
    }

    orIter >= orArr.length - 1 ? (orIter = 0) : orIter++;
    lightIter >= lightnessScheme.length - 1 ? (lightIter = 0) : lightIter++;
  }
  
  ctx.restore()
};

setCanvasSize();
tesseracts(baseW);

window.addEventListener('resize', () => {
  setCanvasSize();
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  tesseracts(baseW);
});

const borderCanvas = document.createElement('canvas');
const borderCtx = borderCanvas.getContext('2d');

Object.assign(borderCanvas.style, {
  position: "fixed",
  top: "0",
  left: "0",
  width: "100vw",
  height: "100vh",
  pointerEvents: "none",
  zIndex: "9999"
});

document.body.appendChild(borderCanvas);

function drawRect(x, y, width, height, lineWidth = 8, color = "#38bdf8") {
  borderCtx.strokeStyle = color;
  borderCtx.lineWidth = lineWidth;
  borderCtx.strokeRect(x, y, width, height);
}

function renderBorder() {
  const borderWidth = 8;
  const half = borderWidth / 2;

  borderCanvas.width = window.innerWidth;
  borderCanvas.height = window.innerHeight;

  borderCtx.clearRect(0, 0, borderCanvas.width, borderCanvas.height);
  drawRect(
    half,
    half,
    borderCanvas.width - borderWidth,
    borderCanvas.height - borderWidth,
    borderWidth,
    "#38bdf8"
  );
}

window.addEventListener("resize", renderBorder);
renderBorder();



