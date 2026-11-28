import type { ChapterRevisionNote } from '../types/tracker';
import { CLASS11_NOTES_CHEM_PART1 } from './class11NotesChemPart1';
import { CLASS11_NOTES_CHEM_PART2 } from './class11NotesChemPart2';
import { CLASS11_NOTES_NDA } from './class11NotesNda';

export const CLASS11_NOTES_CHEM_AND_NDA: ChapterRevisionNote[] = [
  ...CLASS11_NOTES_CHEM_PART1,
  ...CLASS11_NOTES_CHEM_PART2,
  ...CLASS11_NOTES_NDA,
];
