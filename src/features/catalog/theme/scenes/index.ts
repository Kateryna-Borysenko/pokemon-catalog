import type { ComponentType } from 'react';
import type { CardThemeId } from '../typeThemes';
import { FireScene } from './FireScene';
import { WaterScene } from './WaterScene';
import { GrassScene } from './GrassScene';
import { GroundScene } from './GroundScene';
import { ElectricScene } from './ElectricScene';
import { IceScene } from './IceScene';
import { PsychicScene } from './PsychicScene';
import { GhostScene } from './GhostScene';
import { DragonScene } from './DragonScene';
import { FairyScene } from './FairyScene';
import { RockScene } from './RockScene';
import { SteelScene } from './SteelScene';
import { FlyingScene } from './FlyingScene';
import { PoisonScene } from './PoisonScene';
import { BugScene } from './BugScene';
import { DarkScene } from './DarkScene';
import { FightingScene } from './FightingScene';
import { NormalScene } from './NormalScene';
import { NeutralScene } from './NeutralScene';

export const scenes: Record<CardThemeId, ComponentType> = {
  fire: FireScene,
  water: WaterScene,
  grass: GrassScene,
  ground: GroundScene,
  electric: ElectricScene,
  ice: IceScene,
  psychic: PsychicScene,
  ghost: GhostScene,
  dragon: DragonScene,
  fairy: FairyScene,
  rock: RockScene,
  steel: SteelScene,
  flying: FlyingScene,
  poison: PoisonScene,
  bug: BugScene,
  dark: DarkScene,
  fighting: FightingScene,
  normal: NormalScene,
  neutral: NeutralScene,
};
