// calculator.js
// Exports a function that computes tile counts and breakdowns.
export function calculateTiles(params){
  const {
    floorWidth, floorLength, floorTileW, floorTileL,
    wallHeight, wallTileW, wallTileH,
    doorW, doorH, doorWallIndex,
    wastePercent
  } = params;

  const waste = Math.max(0, (wastePercent || 0) / 100);

  // Floor: use tiling (count whole tiles needed across and down)
  const floorCols = Math.ceil(floorWidth / floorTileW);
  const floorRows = Math.ceil(floorLength / floorTileL);
  const floorTilesRaw = floorCols * floorRows;
  const floorTilesWithWaste = Math.ceil(floorTilesRaw * (1 + waste));

  // Walls: four walls: A (front, width), B (right, length), C (back, width), D (left, length)
  const wallLengths = [floorWidth, floorLength, floorWidth, floorLength];
  const walls = [];
  let wallTilesTotalRaw = 0;

  for(let i=0;i<4;i++){
    const len = wallLengths[i];
    const cols = Math.ceil(len / wallTileW);
    const rows = Math.ceil(wallHeight / wallTileH);
    let tiles = cols * rows;

    // Subtract door estimate on chosen wall (approximate by tile counts)
    let doorTiles = 0;
    if(i === Number(doorWallIndex)){
      const dCols = Math.ceil(Math.min(doorW, len) / wallTileW);
      const dRows = Math.ceil(Math.min(doorH, wallHeight) / wallTileH);
      doorTiles = dCols * dRows;
      tiles = Math.max(0, tiles - doorTiles);
    }

    wallTilesTotalRaw += tiles;
    walls.push({index:i,length:len,cols,rows,tiles,doorTiles});
  }

  const wallTilesWithWaste = Math.ceil(wallTilesTotalRaw * (1 + waste));

  return {
    floor: {cols: floorCols, rows: floorRows, raw: floorTilesRaw, withWaste: floorTilesWithWaste},
    walls: walls,
    wallsTotalRaw: wallTilesTotalRaw,
    wallsWithWaste: wallTilesWithWaste,
    wastePercent: wastePercent
  };
}
