import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { command, commandArgs, directory, instructions, readMode, saveMode } from './modes.js';

function handle(input) {
  const { hook_event_name: event, session_id: id } = input;
  if (!['SessionStart', 'UserPromptSubmit'].includes(event)) return {};
  if (typeof id !== 'string' || !id) throw new Error('Reply 缺少会话 ID，无法隔离档位');
  const file = join(process.env.PLUGIN_DATA || directory, 'sessions', createHash('sha256').update(id).digest('hex'));
  const saved = readMode(file);
  const current = saved ?? readMode();
  const args = event === 'UserPromptSubmit' ? commandArgs(input.prompt ?? '') : undefined;
  const result = args === undefined ? { mode: current } : command(args, current);
  if (saved !== result.mode) saveMode(file, result.mode);
  const additionalContext = result.message
    ? `Reply 命令结果（仅简短转告用户）：${result.message}`
    : instructions(result.mode);
  return additionalContext ? { hookSpecificOutput: { hookEventName: event, additionalContext } } : {};
}

const input = JSON.parse(readFileSync(0, 'utf8').replace(/^\uFEFF/, ''));
process.stdout.write(JSON.stringify(handle(input)));
