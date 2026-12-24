// Draws a floor plan from a list of rooms in metres. Walls, doors and windows are worked out here.
const EPS = 1e-6;
const OUTDOOR = 'terrace';
const OPEN = ['living', 'kitchen', 'dining'];
const NO_WINDOW = ['hall', 'landing', 'corridor', 'store'];
const n = (value) => +value.toFixed(3);

export const isIndoor = (room) => room.type !== OUTDOOR;
export const areaOf = (room) => room.w * room.h;

/** Wall shared by two rooms: { side of a, from, to } or null. */
export function shared(a, b) {
  const across = [Math.max(a.y, b.y), Math.min(a.y + a.h, b.y + b.h)];
  const along = [Math.max(a.x, b.x), Math.min(a.x + a.w, b.x + b.w)];
  const touch = (p, q) => Math.abs(p - q) < EPS;
  if (across[1] - across[0] > EPS) {
    if (touch(a.x + a.w, b.x)) return { side: 'right', from: across[0], to: across[1] };
    if (touch(b.x + b.w, a.x)) return { side: 'left', from: across[0], to: across[1] };
  }
  if (along[1] - along[0] > EPS) {
    if (touch(a.y + a.h, b.y)) return { side: 'bottom', from: along[0], to: along[1] };
    if (touch(b.y + b.h, a.y)) return { side: 'top', from: along[0], to: along[1] };
  }
  return null;
}

export function overlaps(rooms) {
  const found = [];
  rooms.forEach((a, i) => rooms.slice(i + 1).forEach((b) => {
    if (a.x + a.w - b.x > EPS && b.x + b.w - a.x > EPS && a.y + a.h - b.y > EPS && b.y + b.h - a.y > EPS) found.push([a.type, b.type]);
  }));
  return found;
}

/** Which room opens into which. The first room is the way in; `door` in a room names the room before it. */
export function doors(rooms) {
  const seen = new Set([rooms[0]]);
  const list = [];
  const reach = (from, to) => {
    const wall = shared(from, to);
    if (!wall || wall.to - wall.from < 0.95) return false;
    seen.add(to);
    list.push({ from, to, wall });
    return true;
  };
  for (const from of seen) {
    for (const to of rooms) {
      if (seen.has(to)) continue;
      if (to.door ? to.door === from.id : !['bedroom', 'bathroom'].includes(from.type) && from.type !== OUTDOOR) reach(from, to);
    }
  }
  return { list, unreached: rooms.filter((room) => !seen.has(room)) };
}

/** Parts of a room's walls with nothing indoors behind them. */
function outside(room, rooms) {
  const free = [];
  for (const side of ['top', 'bottom', 'left', 'right']) {
    const upright = side === 'left' || side === 'right';
    let parts = [upright ? [room.y, room.y + room.h] : [room.x, room.x + room.w]];
    for (const other of rooms) {
      if (other === room || !isIndoor(other)) continue;
      const wall = shared(room, other);
      if (wall?.side !== side) continue;
      parts = parts.flatMap(([a, b]) => [[a, Math.min(b, wall.from)], [Math.max(a, wall.to), b]]).filter(([a, b]) => b - a > EPS);
    }
    for (const [from, to] of parts) free.push({ side, from, to });
  }
  return free.sort((a, b) => (b.to - b.from) - (a.to - a.from));
}

const onWall = (room, side, from, to) => {
  const x = side === 'right' ? room.x + room.w : room.x;
  const y = side === 'bottom' ? room.y + room.h : room.y;
  return side === 'left' || side === 'right' ? [x, from, x, to] : [from, y, to, y];
};
const line = ([x1, y1, x2, y2]) => `M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}`;
const INWARD = { top: [0, 1], bottom: [0, -1], left: [1, 0], right: [-1, 0] };
const OPPOSITE = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };

/** Space kept free in front of a door, inside a room. */
function zone(room, side, from, to) {
  const [x1, y1, x2, y2] = onWall(room, side, from, to);
  const [dx, dy] = INWARD[side];
  return { x: Math.min(x1, x2, x1 + dx, x2 + dx), y: Math.min(y1, y2, y1 + dy, y2 + dy), w: Math.abs(x2 - x1) || 1, h: Math.abs(y2 - y1) || 1 };
}

/** A double bed, 1.6 by 2 metres, so the eye has something familiar to measure with. */
function bed(room, blocked) {
  for (const side of ['left', 'right', 'top', 'bottom']) {
    const upright = side === 'left' || side === 'right';
    const [w, h] = upright ? [2, 1.6] : [1.6, 2];
    if (w > room.w - 0.7 || h > room.h - 0.3) continue;
    for (const part of [0.5, 0.3, 0.7, 0.15, 0.85]) {
      const box = {
        w, h,
        x: side === 'left' ? room.x + 0.12 : side === 'right' ? room.x + room.w - w - 0.12 : room.x + 0.12 + (room.w - w - 0.24) * part,
        y: side === 'top' ? room.y + 0.12 : side === 'bottom' ? room.y + room.h - h - 0.12 : room.y + 0.12 + (room.h - h - 0.24) * part,
      };
      if (blocked.some((b) => overlaps([box, b]).length)) continue;
      const pillow = upright
        ? `M${n(side === 'left' ? box.x + 0.45 : box.x + w - 0.45)} ${n(box.y)}v${h}`
        : `M${n(box.x)} ${n(side === 'top' ? box.y + 0.45 : box.y + h - 0.45)}h${w}`;
      return `M${n(box.x)} ${n(box.y)}h${w}v${h}h${-w}z${pillow}`;
    }
  }
  return '';
}

function stairs({ x, y, w, h }) {
  let path = `M${n(x)} ${n(y)}h${w}v${h}h${-w}z`;
  if (h >= w) for (let s = 0.28; s < h - 0.05; s += 0.28) path += `M${n(x)} ${n(y + s)}h${w}`;
  else for (let s = 0.28; s < w - 0.05; s += 0.28) path += `M${n(x + s)} ${n(y)}v${h}`;
  return path;
}

export const size = (rooms) => ({ w: Math.max(...rooms.map((r) => r.x + r.w)), h: Math.max(...rooms.map((r) => r.y + r.h)) });

/** SVG group for one level. Rooms get numbers when `first` is given. */
export function drawLevel(level, { x = 0, y = 0, first = 0, entry = false } = {}) {
  const { rooms } = level;
  const indoor = rooms.filter(isIndoor);
  const { list } = doors(rooms);
  let gaps = '', leaves = '', glass = '', furniture = '';
  const blocked = new Map(rooms.map((room) => [room, []]));

  for (const { from, to, wall } of list) {
    const wide = (OPEN.includes(from.type) || from.type === 'hall') && OPEN.includes(to.type) || !isIndoor(to);
    const length = wall.to - wall.from;
    const width = wide ? Math.min(length - 0.5, 2.6) : 0.85;
    const start = wide ? wall.from + (length - width) / 2 : wall.from + Math.min(0.2, (length - width) / 2);
    const gap = onWall(from, wall.side, start, start + width);
    if (isIndoor(to)) gaps += line(gap); else glass += line(gap);
    blocked.get(to).push(zone(to, OPPOSITE[wall.side], start, start + width));
    blocked.get(from).push(zone(from, wall.side, start, start + width));
    if (!wide) {
      const [dx, dy] = INWARD[OPPOSITE[wall.side]];
      const [x1, y1, x2, y2] = gap;
      const tip = [x1 + dx * width, y1 + dy * width];
      const turn = (x2 - x1) * dy - (y2 - y1) * dx > 0 ? 0 : 1;
      leaves += `M${n(x1)} ${n(y1)}L${n(tip[0])} ${n(tip[1])}A${width} ${width} 0 0 ${turn} ${n(x2)} ${n(y2)}`;
    }
  }
  let way = '';
  if (entry) {
    const wall = outside(rooms[0], rooms).find((w) => w.side === 'top') ?? outside(rooms[0], rooms)[0];
    const middle = (wall.from + wall.to) / 2;
    const [x1, y1, x2, y2] = onWall(rooms[0], wall.side, middle - 0.5, middle + 0.5);
    gaps += line([x1, y1, x2, y2]);
    const [dx, dy] = INWARD[wall.side];
    const [cx, cy] = [(x1 + x2) / 2 - dx * 0.35, (y1 + y2) / 2 - dy * 0.35];
    way = `<path class="way" d="M${n(cx)} ${n(cy)}L${n(cx - dx * 0.7 - dy * 0.45)} ${n(cy - dy * 0.7 - dx * 0.45)}L${n(cx - dx * 0.7 + dy * 0.45)} ${n(cy - dy * 0.7 + dx * 0.45)}z"/>`;
  }
  for (const room of indoor) {
    if (!NO_WINDOW.includes(room.type)) {
      const wall = outside(room, rooms).find((w) => !list.some((d) => d.from === room && !isIndoor(d.to) && d.wall.side === w.side));
      if (wall && wall.to - wall.from > 1) {
        const half = Math.min((wall.to - wall.from) * 0.3, room.type === 'bathroom' ? 0.45 : 1.4);
        const middle = (wall.from + wall.to) / 2;
        glass += line(onWall(room, wall.side, middle - half, middle + half));
      }
    }
    if (room.type === 'bedroom') furniture += bed(room, blocked.get(room));
    if (room.stairs) furniture += stairs(room.stairs);
  }
  const walls = indoor.map((r) => `M${n(r.x)} ${n(r.y)}h${r.w}v${r.h}h${-r.w}z`).join('');
  const shape = (r, i) => `<rect class="${isIndoor(r) ? 'room' : 'outdoor'}"${first ? ` data-room="${first + i}"` : ''} x="${n(r.x)}" y="${n(r.y)}" width="${r.w}" height="${r.h}"/>`;
  /** Numbers stand in the middle, but in the far corner of a bedroom, clear of the bed. */
  const label = (r, i) => {
    const [cx, cy] = r.type === 'bedroom' ? [r.x + r.w - 0.65, r.y + r.h - 0.65] : [r.x + r.w / 2 + (r.stairs ? 0.6 : 0), r.y + r.h / 2];
    return `<text x="${n(cx)}" y="${n(cy)}">${first + i}</text>`;
  };
  return `<g${x || y ? ` transform="translate(${n(x)} ${n(y)})"` : ''}>${rooms.map(shape).join('')}<path class="thin" d="${furniture}${leaves}"/><path class="walls" pathLength="1" d="${walls}"/><path class="gaps" d="${gaps}"/><path class="glass" d="${glass}"/>${way}${first ? rooms.map(label).join('') : ''}</g>`;
}

export function totals(home) {
  const indoor = home.levels.flatMap((level) => level.rooms).filter(isIndoor);
  const outdoor = home.levels.flatMap((level) => level.rooms).filter((room) => !isIndoor(room));
  const sum = (rooms) => +rooms.reduce((total, room) => total + areaOf(room), 0).toFixed(1);
  return {
    area: sum(indoor), terrace: sum(outdoor), levels: home.levels.length,
    bedrooms: indoor.filter((room) => room.type === 'bedroom').length,
    bathrooms: indoor.filter((room) => room.type === 'bathroom').length,
  };
}
