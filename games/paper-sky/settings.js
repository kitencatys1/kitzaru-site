/* every setting of the game: [group, id, name, kind, first value, choices or [from, to, step, text]] */
export const LIST = [
  ['Flying', 'move', 'Movement', 'pick', 'mouse', [['mouse', 'Mouse'], ['point', 'Pointer'], ['stick', 'Joystick'], ['drag', 'Hold and drag'], ['keys', 'Keys only']]],
  ['Flying', 'sens', 'Mouse sensitivity', 'bar', 1, [.2, 3, .05, v => v.toFixed(2)]],
  ['Flying', 'kspeed', 'Speed with keys', 'bar', 1, [.4, 2.5, .05, v => v.toFixed(2)]],
  ['Flying', 'inv', 'Up is down', 'tick', false],
  ['Flying', 'swap', 'Swap left and right tilt', 'tick', false],
  ['Flying', 'hold', 'Tilt', 'pick', 'hold', [['hold', 'Hold'], ['switch', 'Press once']]],
  ['Game', 'planes', 'Planes for a song', 'pick', 10, [[3, '3'], [5, '5'], [10, '10'], [0, 'Endless']]],
  ['Game', 'bar', 'Way to the finish', 'tick', true],
  ['Game', 'metres', 'Distance to the finish', 'tick', true],
  ['Game', 'title', 'Song name at the start', 'tick', true],
  ['Sound', 'music', 'Music', 'bar', 1, [0, 1.5, .05, v => Math.round(v * 100) + '%']],
  ['Sound', 'fx', 'Sounds', 'bar', 1, [0, 1.5, .05, v => Math.round(v * 100) + '%']],
  ['Sound', 'wind', 'Wind', 'bar', 1, [0, 2, .05, v => Math.round(v * 100) + '%']],
  ['Sound', 'check', 'Sound after a tilt', 'tick', true],
  ['Sound', 'delay', 'Sound delay', 'bar', 0, [-150, 300, 5, v => Math.round(v) + ' ms']],
  ['Picture', 'fps', 'Max FPS', 'pick', 0, [[30, '30'], [60, '60'], [120, '120'], [144, '144'], [240, '240'], [0, 'No limit']]],
  ['Picture', 'showfps', 'Show FPS', 'tick', false],
  ['Picture', 'quality', 'Sharpness', 'pick', 'auto', [['low', 'Low'], ['mid', 'Medium'], ['high', 'High'], ['auto', 'Automatic']]],
  ['Picture', 'shadow', 'Shadows', 'tick', true],
  ['Picture', 'clouds', 'Clouds', 'pick', 2, [[0, 'Off'], [1, 'Few'], [2, 'Many']]],
  ['Picture', 'lines', 'Wind lines', 'tick', true],
  ['Picture', 'trail', 'Lines behind the plane', 'tick', true],
  ['Picture', 'bits', 'Paper bits', 'tick', true],
  ['Picture', 'sun', 'Sun moves with the beat', 'tick', true],
  ['Picture', 'puls', 'Obstacles bounce with the beat', 'tick', true],
  ['Picture', 'shake', 'Shaking after a crash', 'tick', true],
  ['Picture', 'lean', 'View leans with the plane', 'tick', true]
];
export function settings(store, changed) {
  const S = {}, saved = store.get('set', {}); for (const [, id, , kind, d, o] of LIST) { const v = saved[id]; S[id] = kind === 'tick' ? (typeof v === 'boolean' ? v : d) : kind === 'bar' ? (typeof v === 'number' && v >= o[0] && v <= o[1] ? v : d) : o.some(x => x[0] === v) ? v : d }
  const set = (id, v) => { S[id] = v; store.set('set', S); changed(id) };
  /* the list on the screen */
  const draw = to => {
    to.textContent = ''; let g; const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e };
    for (const [group, id, name, kind, , o] of LIST) {
      if (group !== g) { g = group; to.append(el('h3', '', g)) }
      const r = el('div', 'opt' + (kind === 'pick' && o.length > 3 ? ' wide' : '')), l = el(kind === 'pick' ? 'span' : 'label', '', name); r.append(l);
      if (kind === 'tick') { const b = el('input'); b.type = 'checkbox'; b.checked = S[id]; b.id = 'o-' + id; l.htmlFor = b.id; b.onchange = () => set(id, b.checked); r.append(b) }
      if (kind === 'bar') { const b = el('input'), t = el('output', '', o[3](S[id])), fill = () => b.style.setProperty('--p', (b.value - o[0]) / (o[1] - o[0]) * 100 + '%'); b.type = 'range'; [b.min, b.max, b.step] = o; b.value = S[id]; b.id = 'o-' + id; l.htmlFor = b.id; fill(); b.oninput = () => { set(id, +b.value); t.textContent = o[3](+b.value); fill() }; r.append(b, t) }
      if (kind === 'pick') { const q = el('div', 'seg'); q.setAttribute('role', 'group'); q.setAttribute('aria-label', name); for (const [v, n] of o) { const b = el('button', '', n); b.type = 'button'; b.setAttribute('aria-pressed', S[id] === v); b.onclick = () => { set(id, v); q.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)) }; q.append(b) } r.append(q) }
      to.append(r);
    }
    const b = el('button', 'btn l', 'Reset settings'); b.type = 'button'; b.onclick = () => { for (const [, id, , , d] of LIST) { S[id] = d; changed(id) } store.set('set', S); draw(to) }; to.append(b);
  };
  return { S, draw };
}
