import { command, commandArgs, load, valid } from './modes.js';
import { instructions } from './instructions.js';

const entryType = 'ailurus.engineering.mode';

export default function engineering(pi) {
  let current;

  function remember(state) {
    pi.appendEntry(entryType, state);
    current = state;
  }

  function showStatus(ctx) {
    // OMP collapses consecutive spaces, so reserve one extra blank cell.
    if (ctx.hasUI) ctx.ui.setStatus('engineering', current.mode === 'off' ? undefined : `⚙ \u2800${current.mode}`);
  }

  function restore(_event, ctx) {
    const saved = ctx.sessionManager.getBranch().findLast(entry =>
      entry.type === 'custom' && entry.customType === entryType && valid(entry.data));
    if (saved) current = saved.data;
    else remember(load());
    showStatus(ctx);
  }

  for (const name of ['session_start', 'session_switch', 'session_tree', 'session_branch']) pi.on(name, restore);

  function execute(args, ctx) {
    const { state, message } = command(args, current);
    if (state !== current) {
      remember(state);
      showStatus(ctx);
    }
    ctx.ui.notify(message, 'info');
  }

  pi.registerCommand('engineering', {
    description: '工程检查 lite | normal | strict | off | status | list | default | rule',
    handler: execute,
  });
  pi.on('input', (event, ctx) => {
    if (event.text.trimStart().startsWith('/') || event.images?.length) return;
    const args = commandArgs(event.text);
    if (args === undefined) return;
    execute(args, ctx);
    return { handled: true };
  });
  pi.on('before_agent_start', event => {
    const rule = instructions(current);
    if (!rule) return;
    const base = event.systemPrompt;
    return { systemPrompt: Array.isArray(base) ? [...base, rule] : `${base}\n\n${rule}` };
  });
}
