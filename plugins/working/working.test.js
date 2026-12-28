import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));

test('Codex isolates sessions, changes future defaults and ignores ordinary prompts', t => {
  const dir = mkdtempSync(join(tmpdir(), 'working test '));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const { hooks } = JSON.parse(readFileSync(join(root, '.codex-plugin/hooks.json')));
  function send(session_id, prompt) {
    const hook_event_name = prompt === undefined ? 'SessionStart' : 'UserPromptSubmit';
    const launch = hooks[hook_event_name][0].hooks[0].command;
    const output = execFileSync(process.execPath, ['-e', launch.match(/^node -e "(.+)"$/)[1]], {
      env: { ...process.env, PLUGIN_ROOT: root, PLUGIN_DATA: dir, XDG_CONFIG_HOME: dir },
      input: JSON.stringify({ hook_event_name, session_id, prompt }), encoding: 'utf8',
    });
    return JSON.parse(output).hookSpecificOutput.additionalContext;
  }
  assert.match(send('a'), /当前档位 auto/);
  assert.match(send('a', '$working:working deep'), /当前 deep/);
  assert.match(send('a', 'working default normal'), /当前 deep，新会话默认 normal/);
  assert.match(send('b'), /当前档位 normal/);
  assert.match(send('a', 'working lite\n解释这个命令'), /当前档位 deep/);
  assert.match(send('a', 'working on a design'), /当前档位 deep/);
  assert.match(send('a', '$working default off'), /用法/);
  assert.match(send('a', 'working status'), /当前 deep，新会话默认 normal/);
  assert.match(send('b', 'working lite'), /当前 lite/);
  assert.match(send('b', 'design deep'), /当前档位 lite/);
  const mixed = send('b', '先设计再用 implement 实现');
  assert.match(mixed, /仅适用于 clarify、design、debug、verify，/);
  assert.doesNotMatch(mixed, /implement/i);
  assert.match(send('b', 'working auto'), /当前 auto/);
  assert.match(send('a'), /当前档位 deep/);
});

test('OMP restores branch depth and preserves existing system instructions', async () => {
  const { default: working } = await import('./omp.js');
  const events = {}, branch = [{ type: 'custom', customType: 'ailurus.working.mode', data: { mode: 'lite' } }];
  let execute, status;
  const ctx = { sessionManager: { getBranch: () => branch }, hasUI: true,
    ui: { setStatus(key, value) { status = value; }, notify() {} } };
  working({ on(name, fn) { events[name] = fn; }, registerCommand(name, { handler }) { execute = handler; },
    appendEntry(customType, data) { branch.push({ type: 'custom', customType, data }); } });
  events.session_start({}, ctx);
  assert.equal(status, 'W lite');
  execute('deep', ctx);
  assert.equal(status, 'W deep');
  const start = systemPrompt => events.before_agent_start({ systemPrompt }).systemPrompt;
  assert.match(start('base'), /^base\s+Working 当前档位 deep/);
  assert.equal(events.input({ text: 'working normal', images: [{}] }, ctx), undefined);
  assert.equal(events.input({ text: '/working auto' }, ctx), undefined);
  assert.match(start(['base'])[1], /当前档位 deep/);
  branch.pop();
  events.session_tree({}, ctx);
  assert.equal(status, 'W lite');
  assert.deepEqual(events.input({ text: 'working normal' }, ctx), { handled: true });
  const prompt = start(['base']);
  assert.equal(prompt[0], 'base');
  assert.match(prompt[1], /当前档位 normal/);
});
