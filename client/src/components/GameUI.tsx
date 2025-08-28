import React from 'react';
import { useCityState } from '../lib/stores/useCityState';
import { ZoneType } from '../lib/cityTypes';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Home, 
  Building, 
  Factory, 
  Construction,
  Trees,
  Shield,
  Flame,
  Cross,
  GraduationCap,
  Trash2
} from 'lucide-react';

const toolIcons = {
  [ZoneType.RESIDENTIAL]: Home,
  [ZoneType.COMMERCIAL]: Building,
  [ZoneType.INDUSTRIAL]: Factory,
  [ZoneType.ROAD]: Construction,
  [ZoneType.PARK]: Trees,
  [ZoneType.POLICE]: Shield,
  [ZoneType.FIRE]: Flame,
  [ZoneType.HOSPITAL]: Cross,
  [ZoneType.SCHOOL]: GraduationCap,
  [ZoneType.EMPTY]: Trash2,
};

const toolNames = {
  [ZoneType.RESIDENTIAL]: 'Residential',
  [ZoneType.COMMERCIAL]: 'Commercial',
  [ZoneType.INDUSTRIAL]: 'Industrial',
  [ZoneType.ROAD]: 'Construction',
  [ZoneType.PARK]: 'Park',
  [ZoneType.POLICE]: 'Police',
  [ZoneType.FIRE]: 'Fire Station',
  [ZoneType.HOSPITAL]: 'Hospital',
  [ZoneType.SCHOOL]: 'School',
  [ZoneType.EMPTY]: 'Demolish',
};

export default function GameUI() {
  const {
    population,
    budget,
    happiness,
    time,
    timeSpeed,
    selectedTool,
    isPlaying,
    hoveredBuilding,
    selectTool,
    togglePlay,
    setTimeSpeed,
    resetCity
  } = useCityState();

  // Update city every frame when playing
  React.useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      useCityState.getState().updateCity();
    }, 1000);
    
    return () => clearInterval(interval);
  }, [isPlaying]);

  const formatMoney = (amount: number) => `$${Math.floor(amount).toLocaleString()}`;
  const formatTime = (time: number) => {
    const days = Math.floor(time / 24);
    const hours = Math.floor(time % 24);
    return `Day ${days}, ${hours}:00`;
  };

  const getHappinessColor = (happiness: number) => {
    if (happiness >= 70) return 'text-green-500';
    if (happiness >= 40) return 'text-yellow-500';
    return 'text-red-500';
  };

  const toolsToShow = [
    ZoneType.RESIDENTIAL,
    ZoneType.COMMERCIAL,
    ZoneType.INDUSTRIAL,
    ZoneType.ROAD,
    ZoneType.PARK,
    ZoneType.POLICE,
    ZoneType.FIRE,
    ZoneType.HOSPITAL,
    ZoneType.SCHOOL,
    ZoneType.EMPTY
  ];

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Top Stats Bar */}
      <div className="absolute top-4 left-4 right-4 pointer-events-auto">
        <Card className="bg-black/80 text-white border-gray-600">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <div className="text-sm text-gray-400">Population</div>
                  <div className="text-lg font-bold">{population.toLocaleString()}</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-400">Budget</div>
                  <div className="text-lg font-bold">{formatMoney(budget)}</div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-400">Happiness</div>
                  <div className={`text-lg font-bold ${getHappinessColor(happiness)}`}>
                    {Math.floor(happiness)}%
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-sm text-gray-400">Time</div>
                  <div className="text-lg font-bold">{formatTime(time)}</div>
                </div>
                
                {/* Hovered Building Info */}
                {hoveredBuilding && hoveredBuilding.zoneType !== ZoneType.EMPTY && (
                  <div className="text-center border-l border-gray-600 pl-6">
                    <div className="text-sm text-gray-400">Building</div>
                    <div className="text-lg font-bold text-blue-400">
                      {toolNames[hoveredBuilding.zoneType]}
                    </div>
                    {hoveredBuilding.population > 0 && (
                      <div className="text-xs text-gray-400">
                        Pop: {hoveredBuilding.population} | Happy: {Math.floor(hoveredBuilding.happiness)}%
                      </div>
                    )}
                  </div>
                )}
              </div>
              
              <div className="flex items-center space-x-2">
                <Button
                  onClick={togglePlay}
                  size="sm"
                  variant={isPlaying ? "destructive" : "default"}
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </Button>
                
                <div className="flex items-center space-x-1">
                  <Button
                    onClick={() => setTimeSpeed(0.5)}
                    size="sm"
                    variant={timeSpeed === 0.5 ? "default" : "outline"}
                  >
                    0.5x
                  </Button>
                  <Button
                    onClick={() => setTimeSpeed(1)}
                    size="sm"
                    variant={timeSpeed === 1 ? "default" : "outline"}
                  >
                    1x
                  </Button>
                  <Button
                    onClick={() => setTimeSpeed(2)}
                    size="sm"
                    variant={timeSpeed === 2 ? "default" : "outline"}
                  >
                    2x
                  </Button>
                  <Button
                    onClick={() => setTimeSpeed(5)}
                    size="sm"
                    variant={timeSpeed === 5 ? "default" : "outline"}
                  >
                    5x
                  </Button>
                </div>
                
                <Button onClick={resetCity} size="sm" variant="outline">
                  <RotateCcw className="w-4 h-4" />
                </Button>
                
                <Button 
                  onClick={() => useCityState.getState().spawnCar()} 
                  size="sm" 
                  variant="outline"
                  title="Spawn a car on roads"
                >
                  🚗
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tool Palette */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 pointer-events-auto">
        <Card className="bg-black/80 text-white border-gray-600">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              {toolsToShow.map((tool) => {
                const Icon = toolIcons[tool];
                const isSelected = selectedTool === tool;
                
                return (
                  <Button
                    key={tool}
                    onClick={() => selectTool(tool)}
                    size="sm"
                    variant={isSelected ? "default" : "outline"}
                    className="flex flex-col items-center p-3 h-16 w-16"
                    title={toolNames[tool]}
                  >
                    <Icon className="w-4 h-4 mb-1" />
                    <span className="text-xs">{toolNames[tool].split(' ')[0]}</span>
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Controls Help */}
      <div className="absolute top-20 right-4 pointer-events-auto">
        <Card className="bg-black/80 text-white border-gray-600">
          <CardHeader>
            <CardTitle className="text-sm">Controls</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="text-xs space-y-1">
              <div><Badge variant="outline" className="mr-2">WASD</Badge>Move camera</div>
              <div><Badge variant="outline" className="mr-2">Q/E</Badge>Rotate camera</div>
              <div><Badge variant="outline" className="mr-2">+/-</Badge>Zoom in/out</div>
              <div><Badge variant="outline" className="mr-2">Click</Badge>Place/demolish</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
