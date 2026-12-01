import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const lessons=defineCollection({loader:glob({pattern:'month-*/lessons/week-*/day-*.md',base:'..'}),schema:z.object({})});
const library=defineCollection({loader:glob({pattern:['books/README.md','resources/LEARNING-LIBRARY.md','resources/READING-AND-PAPERS.md','resources/TOOLS.md'],base:'..'}),schema:z.object({})});
export const collections={lessons,library};