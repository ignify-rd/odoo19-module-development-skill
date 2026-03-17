#!/usr/bin/env node

import { program } from 'commander';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readFileSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const pkg = JSON.parse(readFileSync(join(__dirname, '..', 'package.json'), 'utf8'));

import { initCommand } from '../src/commands/init.js';
import { updateCommand } from '../src/commands/update.js';

program
  .name('odoo-skill')
  .description('Install Odoo 19 module development skill for AI assistants')
  .version(pkg.version);

program
  .command('init')
  .description('Install odoo19-module-development skill into your AI assistant configuration')
  .option('--ai <type>', 'AI assistant type (claude, cursor, windsurf, copilot, roocode, gemini, kiro, codex, qoder, trae, opencode, continue, codebuddy, droid, antigravity, all)', 'claude')
  .action((options) => initCommand(options));

program
  .command('update')
  .description('Update skill to the latest version from npm')
  .option('--ai <type>', 'AI assistant type', 'claude')
  .action((options) => updateCommand(options));

program.parse();
