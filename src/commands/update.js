import { execSync } from 'child_process';
import { logger } from '../utils/logger.js';
import { initCommand } from './init.js';

const PACKAGE_NAME = 'odoo19-module-development-skill';

export async function updateCommand(options = {}) {
  logger.title('Odoo 19 Skill Updater');
  logger.info('Pulling latest version from npm...');
  console.log();

  try {
    execSync(`npm install -g ${PACKAGE_NAME}@latest`, { stdio: 'inherit' });
    console.log();
    await initCommand(options);
  } catch (error) {
    logger.warn('Could not update from npm.');
    logger.dim('Make sure you have network access and npm is configured.');
    logger.dim(`  Manual update: npm install -g ${PACKAGE_NAME}@latest`);
    console.log();
    logger.info('Installing skill from current local version...');
    console.log();
    await initCommand(options);
  }
}
