import { mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { randomUUID } from 'node:crypto';

const config = process.env.XDG_CONFIG_HOME || (process.platform === 'win32'
  ? process.env.APPDATA || join(homedir(), 'AppData', 'Roaming')
  : join(homedir(), '.config'));
export const directory = join(config, 'ailurus-working');
const defaultFile = join(directory, 'default');
const modes = ['auto', 'lite', 'normal', 'deep'];
export const isMode = mode => modes.includes(mode);

export function instructions(mode) {
  return `Working 当前档位 ${mode}。仅适用于 clarify、design、debug、verify，按各技能定义解释，当前任务的明确要求优先。进入功能实施时不沿用此档位。`;
}

export function readMode(file = defaultFile) {
  let mode;
  try {
    mode = readFileSync(file, 'utf8').trim();
  } catch (error) {
    if (error.code === 'ENOENT') return file === defaultFile ? 'auto' : undefined;
    throw error;
  }
  if (!isMode(mode)) throw new Error(`无效的工作档位文件 ${file}`);
  return mode;
}

export function saveMode(file, mode) {
  if (!isMode(mode)) throw new Error('无效的工作档位');
  mkdirSync(dirname(file), { recursive: true, mode: 0o700 });
  const tmp = `${file}.${randomUUID()}.tmp`;
  try {
    writeFileSync(tmp, `${mode}\n`, { flag: 'wx', mode: 0o600 });
    renameSync(tmp, file);
  } finally {
    rmSync(tmp, { force: true });
  }
}

export function commandArgs(text) {
  const match = /^(\$working:working|\$working|\/working|working)(?:[ \t]+([^\r\n]*))?$/i.exec(text.trim());
  if (!match) return;
  const args = match[2]?.toLowerCase() ?? '';
  // Leave ordinary English sentences beginning with “working” to the agent.
  if (match[1].toLowerCase() === 'working' && args && args !== 'status' && !isMode(args) && !/^default[ \t]+\w+$/.test(args)) return;
  return args;
}

export function command(args, current) {
  const input = args.trim().toLowerCase().replace(/[ \t]+/g, ' ');
  let preferred = readMode();
  let mode = current;
  if (input.startsWith('default ') && isMode(input.slice(8))) {
    preferred = input.slice(8);
    saveMode(defaultFile, preferred);
  } else if (isMode(input)) {
    mode = input;
  } else if (input && input !== 'status') {
    return { mode, message: '用法：working [auto|lite|normal|deep|status|default <档位>]' };
  }
  return { mode, message: `Working 当前 ${mode}，新会话默认 ${preferred}。` };
}
