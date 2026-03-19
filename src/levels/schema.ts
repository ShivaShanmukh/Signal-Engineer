export type LevelType = 'connect' | 'route' | 'sequence' | 'layer';

export interface LevelNode {
  id: number;
  x: number;
  y: number;
  label: string;
  type: 'start' | 'normal' | 'end';
  layer?: 1 | 2; // omit = visible in both layers
}

export interface LevelConnection {
  from: number;
  to: number;
  active: boolean;
  blocked?: boolean; // route mechanic: true = invalid path
  layer?: 1 | 2; // omit = exists in both layers
}

export interface LevelRules {
  requiredConnections?: { from: number; to: number }[];
  sequenceOrder?: number[];
  requiresLayerSwitch?: boolean;
}

export interface LevelData {
  id: number;
  type: LevelType;
  title: string;
  instruction: string;
  hint: string;
  nodes: LevelNode[];
  connections: LevelConnection[];
  rules: LevelRules;
}
