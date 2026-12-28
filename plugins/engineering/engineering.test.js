import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));

test('Codex keeps active sessions independent of defaults and only handles standalone controls', t => {
  const dir = mkdtempSync(join(tmpdir(), 'eng test '));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const { hooks } = JSON.parse(readFileSync(join(root, '.codex-plugin/hooks.json')));
  function send(session_id, prompt) {
    const hook_event_name = prompt === undefined ? 'SessionStart' : 'UserPromptSubmit';
    const launch = hooks[hook_event_name][0].hooks[0].command;
    const output = execFileSync(process.execPath, ['-e', launch.match(/^node -e "(.+)"$/)[1]], {
      env: { ...process.env, PLUGIN_ROOT: root, PLUGIN_DATA: dir, XDG_CONFIG_HOME: dir },
      input: JSON.stringify({ hook_event_name, session_id, prompt }), encoding: 'utf8',
    });
    return JSON.parse(output).hookSpecificOutput?.additionalContext;
  }
  assert.match(send('a'), /当前 normal/);
  send('a', '$engineering:engineering default strict');
  send('a', 'engineering default rule concurrency off');
  assert.match(send('a', 'engineering off\n分析这个命令'), /当前 normal[\s\S]*concurrency/);
  const second = send('b');
  assert.match(second, /当前 strict/);
  assert.doesNotMatch(second, /concurrency/);
  send('b', 'engineering rule concurrency auto');
  assert.match(send('b', '修复并发错误'), /concurrency/);
  send('a', 'engineering off');
  assert.equal(send('a', '实现功能'), undefined);
  assert.match(send('a', 'engineering status'), /当前 off/);
  assert.match(send('a', '$engineering'), /当前 strict/);
});

test('OMP restores branch overrides without losing other system instructions', async () => {
  const { default: engineering } = await import('./omp.js');
  const events = {}, branch = [{ type: 'custom', customType: 'ailurus.engineering.mode', data: { mode: 'lite', rules: {} } }];
  let execute, status;
  const ctx = { sessionManager: { getBranch: () => branch }, hasUI: true,
    ui: { setStatus(key, value) { status = value; }, notify() {} } };
  engineering({ on(name, fn) { events[name] = fn; }, registerCommand(name, { handler }) { execute = handler; },
    appendEntry(customType, data) { branch.push({ type: 'custom', customType, data }); } });
  events.session_start({}, ctx);
  assert.equal(status, '⚙ \u2800lite');
  execute('rule concurrency strict', ctx);
  const start = () => events.before_agent_start({ systemPrompt: ['base'] });
  assert.equal(start().systemPrompt[0], 'base');
  assert.match(start().systemPrompt[1], /concurrency[^；]*命中时严格/);
  assert.equal(events.input({ text: 'engineering off', images: [{}] }, ctx), undefined);
  execute('off', ctx);
  assert.equal(start(), undefined);
  assert.equal(status, undefined);
  branch.pop();
  events.session_tree({}, ctx);
  assert.match(start().systemPrompt[1], /当前 lite/);
  assert.match(start().systemPrompt[1], /concurrency[^；]*命中时严格/);
});
