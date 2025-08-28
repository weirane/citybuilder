import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { CityState, CityTile, ZoneType, BUILDING_CONFIGS } from "../cityTypes";
import { createEmptyGrid, calculateHappiness, calculatePopulation, calculateAverageHappiness, canPlaceZone } from "../cityUtils";

interface CarData {
  id: string;
  startPos: [number, number];
  endPos: [number, number];
  color: string;
}

interface CityActions {
  // Grid actions
  placeZone: (x: number, z: number, zoneType: ZoneType) => void;
  demolishZone: (x: number, z: number) => void;
  
  // Tool actions
  selectTool: (tool: ZoneType) => void;
  
  // Time actions
  togglePlay: () => void;
  setTimeSpeed: (speed: number) => void;
  
  // Update actions
  updateCity: () => void;
  resetCity: () => void;
  
  // Hover actions
  setHoveredBuilding: (tile: CityTile | null) => void;
  
  // Car actions
  spawnCar: () => void;
  removeCar: (id: string) => void;
}

const INITIAL_BUDGET = 10000;
const GRID_SIZE = 20;

export const useCityState = create<CityState & CityActions>()(
  subscribeWithSelector((set, get) => ({
    // Initial state
    grid: createEmptyGrid(GRID_SIZE),
    gridSize: GRID_SIZE,
    population: 0,
    budget: INITIAL_BUDGET,
    happiness: 50,
    time: 0,
    timeSpeed: 1,
    selectedTool: ZoneType.RESIDENTIAL,
    isPlaying: false,
    hoveredBuilding: null,
    cars: [],

    // Actions
    placeZone: (x: number, z: number, zoneType: ZoneType) => {
      const state = get();
      
      if (!canPlaceZone(x, z, zoneType, state.grid, state.budget)) {
        console.log(`Cannot place ${zoneType} at ${x},${z}. Budget: ${state.budget}, Cost: ${BUILDING_CONFIGS[zoneType].cost}`);
        return;
      }

      const newGrid = state.grid.map(row => [...row]);
      const config = BUILDING_CONFIGS[zoneType];
      
      newGrid[x][z] = {
        ...newGrid[x][z],
        zoneType,
        buildingLevel: zoneType === ZoneType.EMPTY ? 0 : 1,
        population: config.populationCapacity * (zoneType === ZoneType.RESIDENTIAL ? 1 : 0.5),
        lastUpdated: Date.now()
      };

      // Recalculate happiness for affected area
      for (let dx = -3; dx <= 3; dx++) {
        for (let dz = -3; dz <= 3; dz++) {
          const nx = x + dx;
          const nz = z + dz;
          if (nx >= 0 && nx < state.gridSize && nz >= 0 && nz < state.gridSize) {
            newGrid[nx][nz].happiness = calculateHappiness(newGrid[nx][nz], newGrid, state.gridSize);
          }
        }
      }

      set({
        grid: newGrid,
        budget: state.budget - config.cost,
        population: calculatePopulation(newGrid),
        happiness: calculateAverageHappiness(newGrid)
      });
    },

    demolishZone: (x: number, z: number) => {
      const state = get();
      if (x < 0 || x >= state.gridSize || z < 0 || z >= state.gridSize) return;

      const newGrid = state.grid.map(row => [...row]);
      const oldTile = newGrid[x][z];
      
      // Return partial cost for demolition
      const refund = Math.floor(BUILDING_CONFIGS[oldTile.zoneType].cost * 0.5);

      newGrid[x][z] = {
        x,
        z,
        zoneType: ZoneType.EMPTY,
        buildingLevel: 0,
        happiness: 50,
        population: 0,
        lastUpdated: Date.now()
      };

      // Recalculate happiness for affected area
      for (let dx = -3; dx <= 3; dx++) {
        for (let dz = -3; dz <= 3; dz++) {
          const nx = x + dx;
          const nz = z + dz;
          if (nx >= 0 && nx < state.gridSize && nz >= 0 && nz < state.gridSize) {
            newGrid[nx][nz].happiness = calculateHappiness(newGrid[nx][nz], newGrid, state.gridSize);
          }
        }
      }

      set({
        grid: newGrid,
        budget: state.budget + refund,
        population: calculatePopulation(newGrid),
        happiness: calculateAverageHappiness(newGrid)
      });
    },

    selectTool: (tool: ZoneType) => {
      set({ selectedTool: tool });
    },

    togglePlay: () => {
      set(state => ({ isPlaying: !state.isPlaying }));
    },

    setTimeSpeed: (speed: number) => {
      set({ timeSpeed: Math.max(0.5, Math.min(5, speed)) });
    },

    updateCity: () => {
      const state = get();
      if (!state.isPlaying) return;

      const newGrid = state.grid.map(row => [...row]);
      let totalTaxes = 0;
      
      // Update each tile
      for (let x = 0; x < state.gridSize; x++) {
        for (let z = 0; z < state.gridSize; z++) {
          const tile = newGrid[x][z];
          
          // Growth logic for residential and commercial zones
          if (tile.zoneType === ZoneType.RESIDENTIAL || tile.zoneType === ZoneType.COMMERCIAL) {
            if (tile.happiness > 70 && tile.buildingLevel < 3) {
              tile.buildingLevel += 0.01 * state.timeSpeed;
              tile.population = Math.floor(BUILDING_CONFIGS[tile.zoneType].populationCapacity * tile.buildingLevel);
            } else if (tile.happiness < 30 && tile.buildingLevel > 1) {
              tile.buildingLevel -= 0.005 * state.timeSpeed;
              tile.population = Math.floor(BUILDING_CONFIGS[tile.zoneType].populationCapacity * tile.buildingLevel);
            }
          }
          
          // Calculate taxes
          if (tile.population > 0) {
            totalTaxes += tile.population * 0.5 * state.timeSpeed;
          }
        }
      }

      set({
        grid: newGrid,
        time: state.time + state.timeSpeed,
        budget: state.budget + totalTaxes,
        population: calculatePopulation(newGrid),
        happiness: calculateAverageHappiness(newGrid)
      });
    },

    resetCity: () => {
      set({
        grid: createEmptyGrid(GRID_SIZE),
        population: 0,
        budget: INITIAL_BUDGET,
        happiness: 50,
        time: 0,
        timeSpeed: 1,
        isPlaying: false,
        hoveredBuilding: null
      });
    },

    setHoveredBuilding: (tile: CityTile | null) => {
      set({ hoveredBuilding: tile });
    },

    spawnCar: () => {
      const state = get();
      
      // Find all road tiles
      const roadTiles: [number, number][] = [];
      for (let x = 0; x < state.gridSize; x++) {
        for (let z = 0; z < state.gridSize; z++) {
          if (state.grid[x][z].zoneType === ZoneType.ROAD) {
            roadTiles.push([x, z]);
          }
        }
      }
      
      // Need at least 2 road tiles to spawn a car
      if (roadTiles.length < 2) return;
      
      // Pick random start and end positions
      const startIdx = Math.floor(Math.random() * roadTiles.length);
      let endIdx = Math.floor(Math.random() * roadTiles.length);
      while (endIdx === startIdx && roadTiles.length > 1) {
        endIdx = Math.floor(Math.random() * roadTiles.length);
      }
      
      const colors = ['#ff0000', '#0000ff', '#ffff00', '#ff8000', '#8000ff', '#00ff80'];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      
      const newCar: CarData = {
        id: `car-${Date.now()}-${Math.random()}`,
        startPos: roadTiles[startIdx],
        endPos: roadTiles[endIdx],
        color: randomColor
      };
      
      set(state => ({
        cars: [...state.cars, newCar]
      }));
    },

    removeCar: (id: string) => {
      set(state => ({
        cars: state.cars.filter(car => car.id !== id)
      }));
    }
  }))
);
