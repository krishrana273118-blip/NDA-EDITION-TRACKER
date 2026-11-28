import { CLASS11_NOTES_CHEM_AND_NDA } from './class11NotesChemAndNda';
import { CLASS11_NOTES_MATHS } from './class11NotesMaths';
import { CLASS11_NOTES_PHYSICS } from './class11NotesPhysics';
import type { ChapterRevisionNote } from '../types/tracker';

export const CLASS11_MASTER_NOTES: ChapterRevisionNote[] = [
  ...CLASS11_NOTES_MATHS,
  ...CLASS11_NOTES_PHYSICS,
  ...CLASS11_NOTES_CHEM_AND_NDA,
];
