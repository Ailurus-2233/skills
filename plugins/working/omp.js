import { command, commandArgs, instructions, isMode, readMode } from './modes.js';

const entryType = 'ailurus.working.mode';

export default function working(pi) {
  let current;

  function select(mode, ctx, persist) {
    if (persist) pi.appendEntry(entryType, { mode });
    current = mode;
    if (ctx.hasUI) ctx.ui.setStatus('working', `W ${mode}`);
  }

  function restore(_event, ctx) {
    const saved = ctx.sessionManager.getBranch().findLast(entry =>
      entry.type === 'custom' && entry.customType === entryType && isMode(entry.data?.mode));
    select(saved?.data.mode ?? readMode(), ctx, !saved);
  }

  for (const name of ['session_start', 'session_switch', 'session_tree', 'session_branch']) pi.on(name, restore);

  function execute(args, ctx) {
    const { mode, message } = command(args, current);
    if (mode !== current) select(mode, ctx, true);
    ctx.ui.notify(message, 'info');
  }

  pi.registerCommand('working', {
    description: '共享工作深度 auto | lite | normal | deep | status | default <档位>',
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
    const base = event.systemPrompt;
    return { systemPrompt: Array.isArray(base) ? [...base, rule] : `${base}\n\n${rule}` };
  });
}
