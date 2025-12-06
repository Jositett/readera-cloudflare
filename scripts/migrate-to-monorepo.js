import { mkdirSync, copyFileSync, readdirSync, statSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const workspaceRoot = join(__dirname, '..');

function copyDirSync(src, dest) {
  mkdirSync(dest, { recursive: true });
  const entries = readdirSync(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = join(src, entry.name);
    const destPath = join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDirSync(srcPath, destPath);
    } else {
      copyFileSync(srcPath, destPath);
    }
  }
}

function migrateApp(sourceDir, targetDir) {
  const fullSource = join(workspaceRoot, sourceDir);
  const fullTarget = join(workspaceRoot, targetDir);

  try {
    console.log(`Migrating ${sourceDir} to ${targetDir}...`);
    copyDirSync(fullSource, fullTarget);
    console.log(`Successfully migrated ${sourceDir} to ${targetDir}`);
  } catch (err) {
    console.error(`Error migrating ${sourceDir}:`, err);
    process.exit(1);
  }
}

// Execute migrations
migrateApp('readwise-api', 'apps/api');
migrateApp('readwise-web', 'apps/web');

console.log('Migration complete. Please verify the files and remove old directories.');