export type LevelType = 'connect' | 'route' | 'sequence' | 'layer' | 'combined';

export interface LevelNode {
  id: number;
  x: number;
  y: number;
  label: string;
  type: 'start' | 'normal' | 'end';
  layer?: 1 | 2; // omit = visible in both layers
  fake?: boolean; // visual decoy node
  signalColor?: string; // e.g. 'blue', 'orange'
}

export interface LevelConnection {
  from: number;
  to: number;
  active: boolean;
  blocked?: boolean; // route mechanic: true = invalid path
  layer?: 1 | 2; // omit = exists in both layers
  directional?: boolean; // true = one-way only (from→to)
  signalColor?: string; // must match node color to activate
  fake?: boolean; // visual decoy connection
}

export interface LevelRules {
  requiredConnections?: { from: number; to: number }[];
  sequenceOrder?: number[];
  requiresLayerSwitch?: boolean;
  requiredSignalColors?: string[]; // colors that must be routed
  splitTarget?: number; // node id where signals must converge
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
