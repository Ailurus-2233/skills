import { mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { randomUUID } from 'node:crypto';

const config = process.env.XDG_CONFIG_HOME || (process.platform === 'win32'
  ? process.env.APPDATA || join(homedir(), 'AppData', 'Roaming')
  : join(homedir(), '.config'));
export const directory = join(config, 'ailurus-engineering');
const defaults = join(directory, 'default.json');
const modes = ['lite', 'normal', 'strict', 'off'];
export const principles = {
  'code-design': '设计与建模', boundary: '数据边界与类型', 'impact-analysis': '影响与接口迁移',
  'resource-lifecycle': '资源生命周期', 'async-cancellation': '异步超时与取消', concurrency: '并发与共享状态',
  'state-management': '状态管理', 'error-handling': '异常恢复', idempotency: '幂等性',
  'data-consistency': '数据一致性', performance: '性能与资源', observability: '日志与诊断',
  configuration: '配置参数', security: '安全与权限', interaction: '交互反馈',
  'root-cause': '根因治理', verification: '测试与验证',
};

export function valid(state) {
  return modes.includes(state?.mode) && !!state.rules && typeof state.rules === 'object' && !Array.isArray(state.rules)
    && Object.entries(state.rules).every(([key, value]) => Object.hasOwn(principles, key) && ['strict', 'off'].includes(value));
}

export function load(file = defaults) {
  let state;
  try {
    state = JSON.parse(readFileSync(file, 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return file === defaults ? { mode: 'normal', rules: {} } : undefined;
  }
  if (!valid(state)) throw new Error(`无效的 Engineering 配置 ${file}`);
  return state;
}

export function save(file, state) {
  if (!valid(state)) throw new Error('无效的工程档位或专项设置');
  mkdirSync(dirname(file), { recursive: true, mode: 0o700 });
  const tmp = `${file}.${randomUUID()}.tmp`;
  try {
    writeFileSync(tmp, JSON.stringify(state) + '\n', { flag: 'wx', mode: 0o600 });
    renameSync(tmp, file);
  } finally {
    rmSync(tmp, { force: true });
  }
}

const usage = 'engineering [lite|normal|strict|off|status|list|default <档位>|[default] rule <原则> auto|strict|off]';
export function commandArgs(text) {
  const match = /^(\$engineering:engineering|\$engineering|\/engineering|engineering)(?:[ \t]+([^\r\n]*))?$/i.exec(text.trim());
  if (!match) return;
  const args = match[2] ?? '';
  if (match[1].toLowerCase() === 'engineering' && args && !/^(status|list|(?:default\s+)?(lite|normal|strict|off|rule\s+[\w-]+\s+\w+))$/i.test(args)) return;
  return args;
}

export function command(args, current) {
  let preferred = load();
  const input = args.trim().toLowerCase().replace(/[ \t]+/g, ' ');
  const persist = input.startsWith('default ');
  const value = persist ? input.slice(8) : input;
  let state = persist ? preferred : current;
  const rule = /^rule ([a-z-]+) (auto|strict|off)$/.exec(value);
  if (rule && Object.hasOwn(principles, rule[1])) {
    const rules = { ...state.rules };
    if (rule[2] === 'auto') delete rules[rule[1]];
    else rules[rule[1]] = rule[2];
    state = { ...state, rules };
  } else if (modes.includes(value)) {
    state = { ...state, mode: value };
  } else if (!input && current.mode === 'off') {
    state = { ...current, mode: preferred.mode === 'off' ? 'normal' : preferred.mode };
  } else if (input && !['status', 'list'].includes(input)) {
    return { state: current, message: usage };
  }
  if (persist) {
    save(defaults, state);
    preferred = state;
    state = current;
  }
  const summary = s => [s.mode, ...Object.entries(s.rules).map(([k, v]) => `${k}=${v}`)].join(' ');
  let message = `Engineering 当前 ${summary(state)}，新会话默认 ${summary(preferred)}。`;
  if (input === 'list') {
    for (const [key, title] of Object.entries(principles)) message += `\n${key} ${title} · ${state.rules[key] ?? 'auto'}`;
  }
  return { state, message };
}
