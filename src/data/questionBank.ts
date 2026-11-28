import { QUESTION_BANK_PART1 } from './questionBankPart1';
import { QUESTION_BANK_PART2 } from './questionBankPart2';
import { QB_MATHS_CH1TO4 } from './qbMathsCh1to4';
import { QB_MATHS_CH5TO7 } from './qbMathsCh5to7';
import { QB_MATHS_CH8TO11 } from './qbMathsCh8to11';
import { QB_MATHS_CH12TO14 } from './qbMathsCh12to14';
import { QB_PHYSICS_CH1TO4 } from './qbPhysicsCh1to4';
import { QB_PHYSICS_CH5TO7 } from './qbPhysicsCh5to7';
import { QB_PHYSICS_CH8TO11 } from './qbPhysicsCh8to11';
import { QB_PHYSICS_CH12TO14 } from './qbPhysicsCh12to14';
import { QB_CHEM_CH1TO3 } from './qbChemCh1to3';
import { QB_CHEM_CH4TO6 } from './qbChemCh4to6';
import { QB_CHEM_CH7TO9 } from './qbChemCh7to9';
import { QB_ENGLISH_ALL } from './qbEnglish';
import { QB_GAT_ALL } from './qbGat';
import type { QuestionBankItem } from '../types/tracker';

export const QUESTION_BANK: QuestionBankItem[] = [
  ...QUESTION_BANK_PART1,
  ...QUESTION_BANK_PART2,
  ...QB_MATHS_CH1TO4,
  ...QB_MATHS_CH5TO7,
  ...QB_MATHS_CH8TO11,
  ...QB_MATHS_CH12TO14,
  ...QB_PHYSICS_CH1TO4,
  ...QB_PHYSICS_CH5TO7,
  ...QB_PHYSICS_CH8TO11,
  ...QB_PHYSICS_CH12TO14,
  ...QB_CHEM_CH1TO3,
  ...QB_CHEM_CH4TO6,
  ...QB_CHEM_CH7TO9,
  ...QB_ENGLISH_ALL,
  ...QB_GAT_ALL,
];
