import { copySync, existsSync, mkdirpSync } from 'fs-extra';
import { join } from 'path';

const workspaceRoot = __dirname + '/..';

function migrateApp(sourceDir: string, targetDir: string) {
  const fullSource = join(workspaceRoot, sourceDir);
  const fullTarget = join(workspaceRoot, targetDir);

  if (!existsSync(fullSource)) {
    console.error(`Source directory ${fullSource} does not exist`);
    process.exit(1);
  }

  // Create target directory if it doesn't exist
  mkdirpSync(fullTarget);

  console.log(`Migrating ${sourceDir} to ${targetDir}...`);
  
  try {
    copySync(fullSource, fullTarget, {
      overwrite: false,
      errorOnExist: false,
      filter: (src) => {
        // Skip node_modules and other unnecessary directories
        if (src.includes('node_modules') || 
            src.includes('.git') || 
            src.includes('.DS_Store')) {
          return false;
        }
        return true;
      }
    });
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