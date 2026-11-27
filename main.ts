// Copy the adjacent front-page image to the output directory, preserving every byte.
import { copyFile, mkdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const sourceDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
await mkdir(outputDir, { recursive: true });
await copyFile(join(sourceDir, 'entry.png'), join(outputDir, 'entry.png'));
