import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { cpSync, existsSync, mkdirSync } from 'fs';
import { logger } from '../utils/logger.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const PACKAGE_ROOT = join(__dirname, '..', '..'); // package root

export const AI_CONFIG = {
  claude:      '.claude/skills',
  cursor:      '.cursor/rules',
  windsurf:    '.windsurf/rules',
  antigravity: '.agent/skills',
  copilot:     '.github/copilot-skills',
  kiro:        '.kiro/rules',
  codex:       '.codex/skills',
  qoder:       '.qoder/rules',
  roocode:     '.roo/rules',
  gemini:      '.gemini/skills',
  trae:        '.trae/rules',
  opencode:    '.opencode/skills',
  continue:    '.continue/skills',
  codebuddy:   '.codebuddy/skills',
  droid:       '.factory/skills',
};

const SKILL_NAME = 'odoo19-module-development';

const SKILL_FILES = [
  'SKILL.md',
  'references',
];

export async function initCommand(options = {}) {
  const ai = options.ai || 'claude';

  logger.title('Odoo 19 Skill Installer');

  if (ai === 'all') {
    logger.info('Installing skill for all AI assistants...');
    console.log();
    for (const [aiType, configDir] of Object.entries(AI_CONFIG)) {
      await installForAI(aiType, configDir);
    }
  } else {
    const configDir = AI_CONFIG[ai];
    if (!configDir) {
      logger.error(`Unsupported AI type: "${ai}". Supported: ${[...Object.keys(AI_CONFIG), 'all'].join(', ')}`);
      process.exit(1);
    }
    await installForAI(ai, configDir);
  }

  console.log();
  logger.info('Next steps:');
  if (ai === 'all') {
    logger.dim('Skill installed for all supported AI assistants.');
  } else {
    logger.dim(`Your skill is now in: ${AI_CONFIG[ai]}/${SKILL_NAME}/`);
  }
  logger.dim('Start working on Odoo 19 code — the skill triggers automatically.');
  console.log();
}

async function installForAI(ai, configDir) {
  const targetBase = join(process.cwd(), configDir, SKILL_NAME);

  logger.info(`Installing for ${ai}...`);
  logger.dim(`Target: ${targetBase}`);

  mkdirSync(targetBase, { recursive: true });

  for (const file of SKILL_FILES) {
    const src = join(PACKAGE_ROOT, file);
    const dest = join(targetBase, file);

    if (!existsSync(src)) {
      logger.warn(`Not found: ${file} (skipping)`);
      continue;
    }

    cpSync(src, dest, { recursive: true });
  }

  logger.success(`Installed: ${SKILL_NAME}`);
  console.log();
}
