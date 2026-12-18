export const PLAYER_W = 16;
export const PLAYER_H = 32;
export function makePlayer(level) {
  return { x: level.spawn.x, y: level.spawn.y, vx: 0, vy: 0, onGround: false, face: 1, flightEnergy: 300, metal: 0 };
}

function solidAt(level, px, py, cell = 16) {
  const x = Math.floor(px / cell), y = Math.floor(py / cell);
  if (x < 0 || x >= level.width || y >= level.height) return true;
  if (y >= 0 && level.tiles[y * level.width + x] > 0) return true;
  return level.objects.some(o => o.type === 'platform' && px >= o.x && px < o.x + (o.width || cell) && py >= o.y && py < o.y + (o.height || cell));
}

export function flap(player, strength = 1.7, cost = 24) {
  if (player.flightEnergy < cost) return false;
  player.vy = -strength;
  player.flightEnergy -= cost;
  return true;
}

export function stepPlayer(player, level, keys) {
  const p = level.physics;
  const dir = (keys.has('ArrowRight') || keys.has('d') ? 1 : 0) - (keys.has('ArrowLeft') || keys.has('a') ? 1 : 0);
  const maxSpeed = keys.has('Shift') ? p.runSpeed : p.walkSpeed;
  if (dir) {
    const acceleration = player.onGround ? p.acceleration : p.airControl;
    player.vx = Math.max(-maxSpeed, Math.min(maxSpeed, player.vx + dir * acceleration));
    player.face = dir;
  } else if (player.onGround) {
    player.vx = Math.abs(player.vx) <= p.groundFriction ? 0 : player.vx - Math.sign(player.vx) * p.groundFriction;
  }

  if (keys.has(' ') && player.onGround) {
    player.vy = p.jumpVelocity;
    player.onGround = false;
  }
  const gravity = player.vy < 0 ? (keys.has(' ') ? p.jumpGravity : (p.jumpReleaseGravity ?? p.gravity)) : p.gravity;
  player.vy = Math.min(p.maxFallSpeed, player.vy + gravity);
  player.x += player.vx;
  if (solidAt(level, player.x, player.y + 3) || solidAt(level, player.x + PLAYER_W - 1, player.y + 3) || solidAt(level, player.x, player.y + PLAYER_H - 2) || solidAt(level, player.x + PLAYER_W - 1, player.y + PLAYER_H - 2)) {
    player.x -= player.vx;
    player.vx = 0;
  }
  player.y += player.vy;
  player.onGround = false;
  if (player.vy >= 0 && (solidAt(level, player.x + 1, player.y + PLAYER_H) || solidAt(level, player.x + PLAYER_W - 2, player.y + PLAYER_H))) {
    player.y = Math.floor((player.y + PLAYER_H) / 16) * 16 - PLAYER_H;
    player.vy = 0;
    player.onGround = true;
  } else if (player.vy < 0 && (solidAt(level, player.x + 1, player.y) || solidAt(level, player.x + PLAYER_W - 2, player.y))) player.vy = 0;

  if (player.onGround) player.flightEnergy = Math.min(300, player.flightEnergy + 2);
  for (const o of [...level.objects]) if (o.type === 'metal' && player.x < o.x + 8 && player.x + PLAYER_W > o.x && player.y < o.y + 8 && player.y + PLAYER_H > o.y) {
    level.objects.splice(level.objects.indexOf(o), 1);
    player.metal++;
  }
  player.x = Math.max(0, Math.min(level.width * 16 - PLAYER_W, player.x));
  if (player.y > level.height * 16) {
    player.x = level.spawn.x;
    player.y = level.spawn.y;
    player.vx = player.vy = 0;
    return 'respawn';
  }
  return null;
}
