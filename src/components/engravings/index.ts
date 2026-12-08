import type { ReactNode } from 'react';
import { ENGRAVINGS as core } from './core';
import { ENGRAVINGS as stoneMedicine } from './stoneMedicine';
import { ENGRAVINGS as agriculture } from './agriculture';
import { ENGRAVINGS as chemistryA } from './chemistryA';
import { ENGRAVINGS as chemistryB } from './chemistryB';
import { ENGRAVINGS as metallurgy } from './metallurgy';
import { ENGRAVINGS as opticsEndgame } from './opticsEndgame';
import { ENGRAVINGS as electricityComputing } from './electricityComputing';
import { ENGRAVINGS as communication } from './communication';
import { ENGRAVINGS as industryA } from './industryA';
import { ENGRAVINGS as industryB } from './industryB';
import { ENGRAVINGS as transport } from './transport';
import { ENGRAVINGS as aerospace } from './aerospace';

/** One engraving per invention (tests/illustrations.test.tsx), split by era to keep files manageable. */
export const ENGRAVINGS: Record<string, ReactNode> = {
  ...core,
  ...stoneMedicine,
  ...agriculture,
  ...chemistryA,
  ...chemistryB,
  ...metallurgy,
  ...opticsEndgame,
  ...electricityComputing,
  ...communication,
  ...industryA,
  ...industryB,
  ...transport,
  ...aerospace,
};
