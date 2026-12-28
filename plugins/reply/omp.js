import { command, commandArgs, instructions, isMode, readMode } from './modes.js';

const entryType = 'ailurus.reply.mode';

export default function reply(pi) {
  let current;

  function remember(mode) {
    pi.appendEntry(entryType, { mode });
    current = mode;
  }

  function showStatus(ctx) {
    if (ctx.hasUI) ctx.ui.setStatus('reply', current === 'off' ? undefined : `reply: ${current}`);
  }

  function restore(_event, ctx) {
    const saved = ctx.sessionManager.getBranch().findLast(entry =>
      entry.type === 'custom' && entry.customType === entryType && isMode(entry.data?.mode));
    if (saved) current = saved.data.mode;
    else remember(readMode());
    showStatus(ctx);
  }

  for (const name of ['session_start', 'session_switch', 'session_tree', 'session_branch']) {
    pi.on(name, restore);
  }

  function execute(args, ctx) {
    const result = command(args, current);
    if (result.mode !== current) {
      remember(result.mode);
      showStatus(ctx);
    }
    ctx.ui.notify(result.message, 'info');
  }

  pi.registerCommand('reply', {
    description: '回复篇幅 brief | normal | detail | off | status | default <档位>',
    handler: execute,
  });
  pi.on('input', (event, ctx) => {
    // Let OMP dispatch /reply through registerCommand exactly once.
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
