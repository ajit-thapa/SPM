const items = [
  'Write CSV processor script [Synced via Claude]',
  'Fix auth redirect bug [Synced via Claude]',
  'Refactor task metrics hook [Synced via Claude]'
];
export function ClaudeActivityFeed() { return <section className="card stretch-card"><div className="section-head"><div><h2>Claude activity feed</h2><p>Recent development tasks synchronized from Claude Code via MCP.</p></div></div><div className="feed-list">{items.map(item => <article className="feed-item" key={item}>{item}</article>)}</div></section>; }
