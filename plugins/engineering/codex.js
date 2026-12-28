import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { command, commandArgs, directory, load, save } from './modes.js';
import { instructions } from './instructions.js';

function handle({ hook_event_name: event, session_id: id, prompt }) {
  if (!['SessionStart', 'UserPromptSubmit'].includes(event)) return {};
  if (typeof id !== 'string' || !id) throw new Error('Engineering 缺少会话 ID，无法隔离档位');
  const file = join(process.env.PLUGIN_DATA || directory, 'sessions', createHash('sha256').update(id).digest('hex'));
  const saved = load(file);
  const current = saved ?? load();
  const args = event === 'UserPromptSubmit' ? commandArgs(prompt ?? '') : undefined;
  const result = args === undefined ? { state: current } : command(args, current);
  if (saved !== result.state) save(file, result.state);
  const additionalContext = result.message
    ? `Engineering 命令结果（仅转告用户）：${result.message}`
    : instructions(result.state);
  return additionalContext ? { hookSpecificOutput: { hookEventName: event, additionalContext } } : {};
}

const input = JSON.parse(readFileSync(0, 'utf8').replace(/^\uFEFF/, ''));
process.stdout.write(JSON.stringify(handle(input)));
