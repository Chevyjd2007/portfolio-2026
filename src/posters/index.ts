import type { ComponentType } from 'react';
import type { PosterProps } from './common';
import Lumen from './Lumen';
import Oru from './Oru';
import Atlas from './Atlas';
import Verde from './Verde';
import Pulse from './Pulse';
import Northwind from './Northwind';

export interface PosterDef {
  slug: string;
  title: string;
  Poster: ComponentType<PosterProps>;
  crops: [string, string];
}

export const POSTERS: PosterDef[] = [
  { slug: 'lumen', title: 'Lumen', Poster: Lumen, crops: ['170 150 300 400', '60 320 360 480'] },
  { slug: 'oru-coffee', title: 'Oru Coffee', Poster: Oru, crops: ['230 270 300 400', '40 400 300 400'] },
  { slug: 'atlas-os', title: 'Atlas OS', Poster: Atlas, crops: ['10 180 360 480', '220 320 360 480'] },
  { slug: 'verde', title: 'Verde', Poster: Verde, crops: ['40 150 360 480', '140 320 360 480'] },
  { slug: 'pulse', title: 'Pulse', Poster: Pulse, crops: ['150 220 300 400', '300 60 300 400'] },
  { slug: 'northwind', title: 'Northwind', Poster: Northwind, crops: ['250 150 300 400', '120 320 360 480'] },
];
