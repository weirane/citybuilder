export enum ZoneType {
  EMPTY = 'empty',
  RESIDENTIAL = 'residential',
  COMMERCIAL = 'commercial',
  INDUSTRIAL = 'industrial',
  ROAD = 'road',
  PARK = 'park',
  POLICE = 'police',
  FIRE = 'fire',
  HOSPITAL = 'hospital',
  SCHOOL = 'school'
}

export interface CityTile {
  x: number;
  z: number;
  zoneType: ZoneType;
  buildingLevel: number; // 0-3, higher levels = taller buildings
  happiness: number; // 0-100
  population: number;
  lastUpdated: number;
}

export interface CityState {
  grid: CityTile[][];
  gridSize: number;
  population: number;
  budget: number;
  happiness: number;
  time: number;
  timeSpeed: number;
  selectedTool: ZoneType;
  isPlaying: boolean;
  hoveredBuilding: CityTile | null;
}

export interface BuildingConfig {
  zoneType: ZoneType;
  color: string;
  height: number;
  cost: number;
  populationCapacity: number;
  happinessModifier: number;
}

export const BUILDING_CONFIGS: Record<ZoneType, BuildingConfig> = {
  [ZoneType.EMPTY]: {
    zoneType: ZoneType.EMPTY,
    color: '#4a5d23',
    height: 0.1,
    cost: 0,
    populationCapacity: 0,
    happinessModifier: 0
  },
  [ZoneType.RESIDENTIAL]: {
    zoneType: ZoneType.RESIDENTIAL,
    color: '#2ecc71',
    height: 2,
    cost: 100,
    populationCapacity: 20,
    happinessModifier: 5
  },
  [ZoneType.COMMERCIAL]: {
    zoneType: ZoneType.COMMERCIAL,
    color: '#3498db',
    height: 3,
    cost: 200,
    populationCapacity: 5,
    happinessModifier: 3
  },
  [ZoneType.INDUSTRIAL]: {
    zoneType: ZoneType.INDUSTRIAL,
    color: '#e74c3c',
    height: 2.5,
    cost: 300,
    populationCapacity: 10,
    happinessModifier: -5
  },
  [ZoneType.ROAD]: {
    zoneType: ZoneType.ROAD,
    color: '#34495e',
    height: 0.2,
    cost: 10,
    populationCapacity: 0,
    happinessModifier: 2
  },
  [ZoneType.PARK]: {
    zoneType: ZoneType.PARK,
    color: '#27ae60',
    height: 0.3,
    cost: 50,
    populationCapacity: 0,
    happinessModifier: 10
  },
  [ZoneType.POLICE]: {
    zoneType: ZoneType.POLICE,
    color: '#9b59b6',
    height: 2,
    cost: 500,
    populationCapacity: 5,
    happinessModifier: 8
  },
  [ZoneType.FIRE]: {
    zoneType: ZoneType.FIRE,
    color: '#e67e22',
    height: 2,
    cost: 400,
    populationCapacity: 3,
    happinessModifier: 6
  },
  [ZoneType.HOSPITAL]: {
    zoneType: ZoneType.HOSPITAL,
    color: '#f39c12',
    height: 3,
    cost: 800,
    populationCapacity: 15,
    happinessModifier: 12
  },
  [ZoneType.SCHOOL]: {
    zoneType: ZoneType.SCHOOL,
    color: '#1abc9c',
    height: 2,
    cost: 600,
    populationCapacity: 8,
    happinessModifier: 15
  }
};
