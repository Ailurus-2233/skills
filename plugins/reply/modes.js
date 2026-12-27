import { mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { randomUUID } from 'node:crypto';

const config = process.env.XDG_CONFIG_HOME || (process.platform === 'win32'
  ? process.env.APPDATA || join(homedir(), 'AppData', 'Roaming')
  : join(homedir(), '.config'));
export const directory = join(config, 'ailurus-reply');
const defaultFile = join(directory, 'default');
const styles = {
  brief: '直接回答。只保留结论、必要定位和验证结果，省略过程复述及额外建议。',
  normal: '结论前置，补充理解结果所需的原因、关键改动和验证依据。',
  detail: '结合问题展开根因、调用链、方案取舍和验证边界，提供可核对的位置或示例，避免重复。',
  off: '',
};
export const isMode = mode => typeof mode === 'string' && Object.hasOwn(styles, mode);

export function instructions(mode) {
  if (mode === 'off') return '';
  return `Reply 当前档位 ${mode}。${styles[mode]} 本轮用户明确指定的篇幅、语言和格式优先。只调整表达，不改变实现范围、分析和验证深度。保留重要风险和未验证项。`;
}

export function readMode(file = defaultFile) {
  let mode;
  try {
    mode = readFileSync(file, 'utf8').trim();
  } catch (error) {
    if (error.code === 'ENOENT') return file === defaultFile ? 'normal' : undefined;
    throw error;
  }
  if (!isMode(mode)) throw new Error(`无效的回复档位文件 ${file}`);
  return mode;
}

export function saveMode(file, mode) {
  if (!isMode(mode)) throw new Error('无效的回复档位');
  mkdirSync(dirname(file), { recursive: true, mode: 0o700 });
  const tmp = `${file}.${randomUUID()}.tmp`;
  try {
    writeFileSync(tmp, `${mode}\n`, { flag: 'wx', mode: 0o600 });
    renameSync(tmp, file);
  } finally {
    rmSync(tmp, { force: true });
  }
}

// Only standalone control messages may mutate preferences.
export function commandArgs(text) {
  const match = /^(\$reply:reply|\$reply|\/reply|reply)(?:[ \t]+([^\r\n]*))?$/i.exec(text.trim());
  if (!match) return;
  const args = match[2] ?? '';
  if (match[1].toLowerCase() === 'reply' && args && !/^(brief|normal|detail|off|status|default[ \t]+\w+)$/i.test(args)) return;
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
  } else if (!input && current === 'off') {
    mode = preferred === 'off' ? 'normal' : preferred;
  } else if (input && input !== 'status') {
    return { mode, message: '用法：reply [brief|normal|detail|off|status|default <档位>]' };
  }
  return { mode, message: `Reply 当前 ${mode}，新会话默认 ${preferred}。` };
}
