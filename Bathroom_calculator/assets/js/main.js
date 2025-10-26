import { calculateTiles } from './calculator.js';
import { drawVisualization } from './visualization.js';

const qs = (s) => document.querySelector(s);

function readInputs(){
  return {
    floorWidth: Number(qs('#floorWidth').value) || 0,
    floorLength: Number(qs('#floorLength').value) || 0,
    floorTileW: Number(qs('#floorTileW').value) || 0,
    floorTileL: Number(qs('#floorTileL').value) || 0,
    wallHeight: Number(qs('#wallHeight').value) || 0,
    wallTileW: Number(qs('#wallTileW').value) || 0,
    wallTileH: Number(qs('#wallTileH').value) || 0,
    doorW: Number(qs('#doorW').value) || 0,
    doorH: Number(qs('#doorH').value) || 0,
    doorWallIndex: Number(qs('#doorWall').value) || 0,
    wastePercent: Number(qs('#waste').value) || 0
  };
}

function updateResults(calc){
  qs('#floorTiles').textContent = `${calc.floor.withWaste} tiles (raw ${calc.floor.raw})`;
  qs('#wallTiles').textContent = `${calc.wallsWithWaste} tiles (raw ${calc.wallsTotalRaw})`;
  const ul = qs('#wallBreakdown'); ul.innerHTML = '';
  calc.walls.forEach(w => {
    const li = document.createElement('li');
    li.textContent = `Wall ${String.fromCharCode(65 + w.index)}: ${w.tiles} tiles${w.doorTiles? ` (door area ~${w.doorTiles} tiles)` : ''}`;
    ul.appendChild(li);
  });
}

function handleCalculate(e){
  e && e.preventDefault();
  const inputs = readInputs();

  // Basic validation
  if(!inputs.floorWidth || !inputs.floorLength || !inputs.floorTileW || !inputs.floorTileL){
    alert('Please provide valid floor dimensions and floor tile size.');
    return;
  }
  if(!inputs.wallHeight || !inputs.wallTileW || !inputs.wallTileH){
    alert('Please provide valid wall height and wall tile size.');
    return;
  }

  const calc = calculateTiles(inputs);
  updateResults(calc);

  // Draw
  const canvas = qs('#vizCanvas');
  // ensure canvas has enough pixel density
  canvas.width = canvas.clientWidth * (window.devicePixelRatio || 1);
  canvas.height = canvas.clientHeight * (window.devicePixelRatio || 1);
  drawVisualization(canvas, inputs, calc);
}

function handleReset(){
  qs('#floorWidth').value = 3000;
  qs('#floorLength').value = 2500;
  qs('#floorTileW').value = 300;
  qs('#floorTileL').value = 300;
  qs('#wallHeight').value = 2400;
  qs('#wallTileW').value = 200;
  qs('#wallTileH').value = 200;
  qs('#doorW').value = 800;
  qs('#doorH').value = 2100;
  qs('#waste').value = 10;
  qs('#doorWall').value = 0;
  handleCalculate();
}

window.addEventListener('DOMContentLoaded', ()=>{
  qs('#calcForm').addEventListener('submit', handleCalculate);
  qs('#resetBtn').addEventListener('click', handleReset);
  // initial draw
  handleCalculate();
  // redraw on resize (throttled)
  let t;
  window.addEventListener('resize', ()=>{ clearTimeout(t); t = setTimeout(handleCalculate, 220); });
});
