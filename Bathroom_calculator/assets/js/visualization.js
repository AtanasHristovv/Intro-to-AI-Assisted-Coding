// visualization.js
// Draws a blueprint-like visualization: floor and 4 wall panels with tile grids and door.
export function drawVisualization(canvas, inputs, calc){
  const ctx = canvas.getContext('2d');
  const DPR = window.devicePixelRatio || 1;
  const W = canvas.width = Math.floor(canvas.clientWidth * DPR);
  const H = canvas.height = Math.floor(canvas.clientHeight * DPR);
  ctx.clearRect(0,0,W,H);

  const pad = Math.floor(18 * DPR);
  const gutter = Math.floor(14 * DPR);

  const leftAreaW = Math.floor(W * 0.60) - pad * 2;
  const rightAreaW = Math.floor(W * 0.35) - pad * 2;

  // Input dims (mm)
  const floorW = inputs.floorWidth;
  const floorL = inputs.floorLength;
  const fTileW = inputs.floorTileW;
  const fTileL = inputs.floorTileL;

  const wallH = inputs.wallHeight;
  const wTileW = inputs.wallTileW;
  const wTileH = inputs.wallTileH;

  const wallLengths = [floorW, floorL, floorW, floorL];

  // Determine scale to fit floor in left area
  const maxFloorPxW = leftAreaW;
  const maxFloorPxH = H - pad*2;
  const scale = Math.max(0.0001, Math.min(maxFloorPxW / floorW, maxFloorPxH / floorL));

  const floorPxW = Math.round(floorW * scale);
  const floorPxH = Math.round(floorL * scale);
  const floorX = pad + Math.floor((leftAreaW - floorPxW) / 2) + pad/2;
  const floorY = pad;

  // draw background panel for floor
  ctx.fillStyle = '#042233';
  roundRect(ctx, floorX - pad/2, floorY - pad/2, floorPxW + pad, floorPxH + pad, 8 * DPR, true, false);

  // draw floor outer
  ctx.strokeStyle = '#6fd2c7';
  ctx.lineWidth = 1.4 * DPR;
  ctx.strokeRect(floorX, floorY, floorPxW, floorPxH);

  // draw floor tile grid
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 0.9 * DPR;
  // vertical lines
  for(let x = 0; x <= floorW; x += fTileW){
    const px = floorX + Math.round(x * scale);
    ctx.beginPath(); ctx.moveTo(px + 0.5, floorY); ctx.lineTo(px + 0.5, floorY + floorPxH); ctx.stroke();
  }
  // horizontal lines
  for(let y = 0; y <= floorL; y += fTileL){
    const py = floorY + Math.round(y * scale);
    ctx.beginPath(); ctx.moveTo(floorX, py + 0.5); ctx.lineTo(floorX + floorPxW, py + 0.5); ctx.stroke();
  }

  // annotate floor dims
  ctx.fillStyle = '#9fbecb';
  ctx.font = `${12 * DPR}px sans-serif`;
  ctx.fillText(`Floor: ${floorW} x ${floorL} mm`, floorX, floorY + floorPxH + 16 * DPR);

  // Draw walls on right: 4 panels stacked
  const panelW = rightAreaW;
  const totalPanelH = H - pad * 2 - gutter * 3;
  const panelH = Math.floor(totalPanelH / 4);
  let panelTop = pad;

  for(let i=0;i<4;i++){
    const wLen = wallLengths[i];
    const panelPxW = Math.round(panelW);
    const panelPxH = Math.round(panelH);
    const px = W - rightAreaW - pad;
    const py = panelTop;

    // background
    ctx.fillStyle = '#031a22';
    roundRect(ctx, px - pad/2, py - pad/2, panelPxW + pad, panelPxH + pad, 6 * DPR, true, false);

    // border
    ctx.strokeStyle = '#60d8c2';
    ctx.lineWidth = 1 * DPR;
    ctx.strokeRect(px, py, panelPxW, panelPxH);

    // compute wall scale (we'll fit wall width into panel width and height into panel height)
    const s = Math.min(panelPxW / wLen, panelPxH / wallH);

    // draw tile grid for wall
    ctx.strokeStyle = 'rgba(255,255,255,0.07)';
    ctx.lineWidth = 0.9 * DPR;
    // vertical lines
    for(let x=0; x <= wLen; x += wTileW){
      const gx = px + Math.round((x) * s);
      ctx.beginPath(); ctx.moveTo(gx + 0.5, py); ctx.lineTo(gx + 0.5, py + Math.round(panelPxH)); ctx.stroke();
    }
    // horizontal lines
    for(let y=0; y <= wallH; y += wTileH){
      const gy = py + Math.round((y) * s);
      ctx.beginPath(); ctx.moveTo(px, gy + 0.5); ctx.lineTo(px + panelPxW, gy + 0.5); ctx.stroke();
    }

    // door rendering if present
    if(i === Number(inputs.doorWallIndex)){
      const doorW = Math.min(inputs.doorW, wLen);
      const doorH = Math.min(inputs.doorH, wallH);
      // place door centered horizontally, bottom-aligned
      const doorPxW = Math.round(doorW * s);
      const doorPxH = Math.round(doorH * s);
      const doorX = px + Math.round((wLen * s - doorPxW) / 2);
      const doorY = py + Math.round(panelPxH - doorPxH);

      // clear door area
      ctx.fillStyle = '#031a22';
      ctx.fillRect(doorX, doorY, doorPxW, doorPxH);
      // door frame
      ctx.strokeStyle = '#fffbeb';
      ctx.lineWidth = 1.4 * DPR;
      ctx.strokeRect(doorX + 1, doorY + 1, doorPxW - 2, doorPxH - 2);

      // label
      ctx.fillStyle = '#ffd7a6';
      ctx.font = `${11 * DPR}px sans-serif`;
      ctx.fillText(`Door ${inputs.doorW}x${inputs.doorH} mm`, doorX + 4, doorY + 14 * DPR);
    }

    // wall label
    ctx.fillStyle = '#9fbecb';
    ctx.font = `${12 * DPR}px sans-serif`;
    ctx.fillText(`Wall ${String.fromCharCode(65+i)}: ${wLen} x ${wallH} mm`, px + 6, py + 14 * DPR);

    panelTop += panelPxH + gutter;
  }

  // small helper: rounded rect
  function roundRect(ctx, x, y, w, h, r, fill, stroke){
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    if(fill) ctx.fill();
    if(stroke) ctx.stroke();
  }
}
