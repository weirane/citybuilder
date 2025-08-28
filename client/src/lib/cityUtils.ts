import { CityTile, ZoneType, BUILDING_CONFIGS } from './cityTypes';

export function createEmptyGrid(size: number): CityTile[][] {
  const grid: CityTile[][] = [];
  for (let x = 0; x < size; x++) {
    grid[x] = [];
    for (let z = 0; z < size; z++) {
      grid[x][z] = {
        x,
        z,
        zoneType: ZoneType.EMPTY,
        buildingLevel: 0,
        happiness: 50,
        population: 0,
        lastUpdated: Date.now()
      };
    }
  }
  return grid;
}

export function calculateHappiness(tile: CityTile, grid: CityTile[][], gridSize: number): number {
  let happiness = 50; // Base happiness
  const config = BUILDING_CONFIGS[tile.zoneType];
  
  // Add zone type modifier
  happiness += config.happinessModifier;
  
  // Check nearby tiles for modifiers
  const radius = 3;
  for (let dx = -radius; dx <= radius; dx++) {
    for (let dz = -radius; dz <= radius; dz++) {
      const nx = tile.x + dx;
      const nz = tile.z + dz;
      
      if (nx >= 0 && nx < gridSize && nz >= 0 && nz < gridSize) {
        const neighbor = grid[nx][nz];
        const distance = Math.abs(dx) + Math.abs(dz);
        const effect = BUILDING_CONFIGS[neighbor.zoneType].happinessModifier / (distance + 1);
        
        // Special bonuses
        if (neighbor.zoneType === ZoneType.PARK) {
          happiness += effect * 2;
        } else if (neighbor.zoneType === ZoneType.ROAD && tile.zoneType !== ZoneType.ROAD) {
          happiness += 2; // Road access bonus
        } else if (neighbor.zoneType === ZoneType.INDUSTRIAL && tile.zoneType === ZoneType.RESIDENTIAL) {
          happiness -= effect * 3; // Industrial pollution penalty for residential
        }
      }
    }
  }
  
  return Math.max(0, Math.min(100, happiness));
}

export function calculatePopulation(grid: CityTile[][]): number {
  let totalPopulation = 0;
  for (let row of grid) {
    for (let tile of row) {
      totalPopulation += tile.population;
    }
  }
  return totalPopulation;
}

export function calculateAverageHappiness(grid: CityTile[][]): number {
  let totalHappiness = 0;
  let populatedTiles = 0;
  
  for (let row of grid) {
    for (let tile of row) {
      if (tile.population > 0) {
        totalHappiness += tile.happiness;
        populatedTiles++;
      }
    }
  }
  
  return populatedTiles > 0 ? totalHappiness / populatedTiles : 50;
}

export function canPlaceZone(x: number, z: number, zoneType: ZoneType, grid: CityTile[][], budget: number): boolean {
  const config = BUILDING_CONFIGS[zoneType];
  
  // Check if within bounds
  if (x < 0 || x >= grid.length || z < 0 || z >= grid[0].length) {
    return false;
  }
  
  // Check if enough budget
  if (budget < config.cost) {
    return false;
  }
  
  // Roads can be placed anywhere (except on existing buildings)
  if (zoneType === ZoneType.ROAD) {
    return grid[x][z].zoneType === ZoneType.EMPTY || grid[x][z].zoneType === ZoneType.ROAD;
  }
  
  // Other buildings need empty space
  return grid[x][z].zoneType === ZoneType.EMPTY;
}
