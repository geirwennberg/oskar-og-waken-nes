export const PLAYER_W = 16;
export const PLAYER_H = 32;
const CELL = 16;
const WATER_TILE = 6;
const THORNS_TILE = 7;
const HAZARD_INTERVAL_FRAMES = 60;

export function makePlayer(level) {
  const spawn = { ...level.spawn };
  return {
    x: spawn.x, y: spawn.y, vx: 0, vy: 0, onGround: false, face: 1,
    flightEnergy: 300, metal: 0, health: 3, lives: 3, invulnerableFrames: 0,
    blueFlameAmmo: 10, projectiles: [], attackCooldown: 0, terrainHazardFrames: 0,
    checkpoint: spawn, animTicks: 0, gameOver: false,
  };
}

export function solidAt(level, px, py, cell = CELL) {
  const x = Math.floor(px / cell), y = Math.floor(py / cell);
  if (x < 0 || x >= level.width) return true;
  if (y >= level.height) return false;
  if (y >= 0) {
    const tile = level.tiles[y * level.width + x];
    if (tile > 0 && tile !== WATER_TILE) return true;
  }
  return level.objects.some(o => o.type === 'platform' && px >= o.x && px < o.x + (o.width || cell) && py >= o.y && py < o.y + (o.height || cell));
}

function overlaps(a, b, aWidth = PLAYER_W, aHeight = PLAYER_H, bWidth = 16, bHeight = 16) {
  return a.x < b.x + bWidth && a.x + aWidth > b.x && a.y < b.y + bHeight && a.y + aHeight > b.y;
}

function terrainAt(level, x, y) {
  const column = Math.floor(x / CELL), row = Math.floor(y / CELL);
  if (column < 0 || column >= level.width || row < 0 || row >= level.height) return 0;
  return level.tiles[row * level.width + column] || 0;
}

function waterContact(level, player) {
  const columns = [player.x + 2, player.x + PLAYER_W - 3];
  let inWater = false, deep = false;
  for (const px of columns) {
    const firstRow = Math.max(0, Math.floor(player.y / CELL));
    const lastRow = Math.min(level.height - 1, Math.floor((player.y + PLAYER_H - 1) / CELL));
    for (let row = firstRow; row <= lastRow; row++) {
      if (terrainAt(level, px, row * CELL + 1) !== WATER_TILE) continue;
      inWater = true;
      if (terrainAt(level, px, (row + 1) * CELL + 1) === WATER_TILE ||
          (row > 0 && terrainAt(level, px, (row - 1) * CELL + 1) === WATER_TILE)) deep = true;
    }
  }
  return { inWater, deep };
}

function onRoseThorns(level, player) {
  const feetY = player.y + PLAYER_H;
  if (Math.abs(feetY / CELL - Math.round(feetY / CELL)) > 0.08) return false;
  const row = Math.round(feetY / CELL);
  return [player.x + 2, player.x + PLAYER_W - 3].some(px => terrainAt(level, px, row * CELL + 1) === THORNS_TILE);
}

function applyTerrainHazard(player, level) {
  const water = waterContact(level, player);
  const thorns = onRoseThorns(level, player);
  const hazard = thorns || water.deep;
  if (!hazard) {
    player.terrainHazardFrames = 0;
    return;
  }
  player.terrainHazardFrames = (player.terrainHazardFrames || 0) + 1;
  const rules = level.terrainRules || {};
  const hazardDefinition = rules[THORNS_TILE] || {};
  const waterDefinition = rules[WATER_TILE] || {};
  const interval = thorns
    ? Number(hazardDefinition.hazard?.intervalFrames) || HAZARD_INTERVAL_FRAMES
    : Math.max(1, Math.round(60 / (Number(waterDefinition.deepWater?.damagePerSecond) || 1)));
  const damage = thorns
    ? Number(hazardDefinition.hazard?.damage) || 1
    : Number(waterDefinition.deepWater?.damage) || 1;
  if (player.terrainHazardFrames >= interval) {
    player.terrainHazardFrames = 0;
    damagePlayer(player, damage, { ignoreInvulnerability: true });
  }
}

function resetAtCheckpoint(player) {
  player.x = player.checkpoint.x;
  player.y = player.checkpoint.y;
  player.vx = player.vy = 0;
  player.onGround = false;
  player.invulnerableFrames = 120;
}

function loseLife(player) {
  player.lives = Math.max(0, player.lives - 1);
  if (player.lives === 0) {
    player.gameOver = true;
    player.health = 0;
    player.vx = player.vy = 0;
    return;
  }
  player.health = 3;
  resetAtCheckpoint(player);
}

export function damagePlayer(player, amount = 1, { ignoreInvulnerability = false } = {}) {
  if ((!ignoreInvulnerability && player.invulnerableFrames > 0) || player.gameOver) return false;
  player.health = Math.max(0, player.health - amount);
  player.invulnerableFrames = 90;
  if (player.health === 0) loseLife(player);
  return true;
}

export function flap(player, strength = 1.7, cost = 24) {
  if (player.flightEnergy < cost) return false;
  player.vy = -strength;
  player.flightEnergy -= cost;
  return true;
}

export function castBlueFlame(player) {
  if (!player || player.gameOver || player.blueFlameAmmo <= 0 || player.attackCooldown > 0) return false;
  const direction = player.face || 1;
  player.projectiles ||= [];
  player.projectiles.push({ x: player.x + (direction > 0 ? PLAYER_W : -8), y: player.y + 13, vx: direction * 2.8, vy: -.35, life: 90 });
  player.blueFlameAmmo--;
  player.attackCooldown = 18;
  return true;
}

export function stepPlayer(player, level, keys) {
  if (player.gameOver) return 'game-over';
  if (player.invulnerableFrames > 0) player.invulnerableFrames--;
  if (player.damageTimer > 0) player.damageTimer--;
  if (player.attackCooldown > 0) player.attackCooldown--;
  const p = level.physics;
  const dir = (keys.has('ArrowRight') || keys.has('d') ? 1 : 0) - (keys.has('ArrowLeft') || keys.has('a') ? 1 : 0);
  const water = waterContact(level, player);
  const waterFactor = water.inWater ? Number(level.terrainRules?.[WATER_TILE]?.movement?.speedMultiplier ?? 0.75) : 1;
  const maxSpeed = (keys.has('Shift') ? p.runSpeed : p.walkSpeed) * waterFactor;
  if (dir) {
    const acceleration = (player.onGround ? p.acceleration : p.airControl) * waterFactor;
    player.vx = Math.max(-maxSpeed, Math.min(maxSpeed, player.vx + dir * acceleration));
    player.face = dir;
  } else if (player.onGround) {
    player.vx = Math.abs(player.vx) <= p.groundFriction ? 0 : player.vx - Math.sign(player.vx) * p.groundFriction;
  }
  if (water.inWater) player.vx = Math.max(-maxSpeed, Math.min(maxSpeed, player.vx));

  if (keys.has(' ') && player.onGround) {
    player.vy = p.jumpVelocity;
    player.onGround = false;
  }
  const gravity = player.vy < 0 ? (keys.has(' ') ? p.jumpGravity : (p.jumpReleaseGravity ?? p.gravity)) : p.gravity;
  player.vy = Math.min(p.maxFallSpeed, player.vy + gravity);
  const previousY = player.y;
  player.previousY = previousY;
  player.previousVy = player.vy;
  player.x += player.vx;
  if (solidAt(level, player.x, player.y + 3) || solidAt(level, player.x + PLAYER_W - 1, player.y + 3) || solidAt(level, player.x, player.y + PLAYER_H - 2) || solidAt(level, player.x + PLAYER_W - 1, player.y + PLAYER_H - 2)) {
    player.x -= player.vx;
    player.vx = 0;
  }
  player.y += player.vy;
  player.onGround = false;
  if (player.vy >= 0 && (solidAt(level, player.x + 1, player.y + PLAYER_H) || solidAt(level, player.x + PLAYER_W - 2, player.y + PLAYER_H))) {
    player.y = Math.floor((player.y + PLAYER_H) / CELL) * CELL - PLAYER_H;
    player.vy = 0;
    player.onGround = true;
  } else if (player.vy < 0 && (solidAt(level, player.x + 1, player.y) || solidAt(level, player.x + PLAYER_W - 2, player.y))) player.vy = 0;

  if (player.onGround && Math.abs(player.vx) > .2) player.animTicks++;
  else if (player.onGround) player.animTicks = 0;
  if (player.onGround) player.flightEnergy = Math.min(300, player.flightEnergy + 2);
  applyTerrainHazard(player, level);
  for (const o of [...level.objects]) if (o.type === 'metal' && overlaps(player, o, PLAYER_W, PLAYER_H, 8, 8)) {
    level.objects.splice(level.objects.indexOf(o), 1);
    player.metal++;
  }
  player.x = Math.max(0, Math.min(level.width * CELL - PLAYER_W, player.x));
  if (player.y > level.height * CELL) {
    loseLife(player);
    return player.gameOver ? 'game-over' : 'life-lost';
  }
  if (player.y < previousY) player.damageTimer = Math.max(0, player.damageTimer || 0);
  return null;
}

function isEnemyGrounded(level, enemy) {
  const width = enemy.width || 16, height = enemy.height || 16;
  return solidAt(level, enemy.x + 1, enemy.y + height + 1) || solidAt(level, enemy.x + width - 2, enemy.y + height + 1);
}

function obstacleHeight(level, enemy, direction) {
  const width = enemy.width || 16, height = enemy.height || 16;
  const edgeX = direction > 0 ? enemy.x + width + 1 : enemy.x - 1;
  let blocks = 0;
  for (let y = enemy.y + height - 2; y >= Math.max(0, enemy.y - 48); y -= CELL) {
    if (!solidAt(level, edgeX, y)) break;
    blocks++;
  }
  return blocks * CELL;
}

function hasGroundWithin(level, x, footY, maxDropBlocks = 0) {
  for (let drop = 0; drop <= maxDropBlocks; drop++) {
    if (solidAt(level, x, footY + drop * CELL)) return true;
  }
  return false;
}

function groundPatrol(enemy, level, speed, options = {}) {
  const width = enemy.width || 16, height = enemy.height || 16;
  enemy.direction ||= 1;
  const direction = enemy.direction;
  const lead = direction > 0 ? enemy.x + width + speed + 1 : enemy.x - speed - 1;
  const wall = solidAt(level, lead, enemy.y + height - 3);
  const floorAhead = hasGroundWithin(level, lead, enemy.y + height + 2, options.maxDropBlocks || 0);
  if (wall) {
    const obstacle = obstacleHeight(level, enemy, direction);
    if (options.canHop && obstacle > 0 && obstacle <= (options.maxObstacleHeight || CELL)) {
      enemy.vy = options.hopSpeed || -2.2;
    } else enemy.direction *= -1;
  } else if (!floorAhead && options.turnAtPits !== false) {
    enemy.direction *= -1;
  }
  enemy.x += enemy.direction * speed;
  if (enemy.vy !== undefined || options.canHop || !isEnemyGrounded(level, enemy)) {
    enemy.vy = Math.min(3, (enemy.vy || 0) + .16);
    enemy.y += enemy.vy;
    if (enemy.vy >= 0 && isEnemyGrounded(level, enemy)) {
      enemy.y = Math.floor((enemy.y + height) / CELL) * CELL - height;
      enemy.vy = 0;
    }
  }
  enemy.animationState = Math.abs(enemy.vy || 0) > .4 ? 'jump' : 'move';
}

export function stepEnemies(level, player, frame = 0) {
  const remove = new Set();
  for (const enemy of level.objects) {
    if (enemy.type !== 'enemy') continue;
    if (enemy.defeated) {
      enemy.defeatFrames = (enemy.defeatFrames || 0) + 1;
      enemy.vy = Math.min(4, (enemy.vy || 0) + .22);
      enemy.x += enemy.defeatVx || 0;
      enemy.y += enemy.vy;
      if (enemy.y > level.height * CELL + 32) remove.add(enemy);
      continue;
    }
    const behavior = enemy.behavior || {};
    const kind = behavior.type || 'ground-patrol';
    const width = enemy.width || 16, height = enemy.height || 16;
    if (enemy.health === undefined) enemy.health = Math.max(1, Number(behavior.health) || 1);
    if (enemy.anchorX === undefined) enemy.anchorX = enemy.x;
    if (enemy.anchorY === undefined) enemy.anchorY = enemy.y;
    enemy.timer = (enemy.timer || 0) + 1;
    enemy.recovery ??= 0;

    if (kind === 'drop-ambush') {
      const activeLane = Math.abs(player.x + PLAYER_W / 2 - (enemy.anchorX + width / 2)) < (behavior.laneWidth || 40) && player.y > enemy.anchorY - 240;
      if (!enemy.state && activeLane) {
        enemy.state = 'drop';
        enemy.y = Math.max(0, enemy.anchorY - (behavior.dropDistance || 112));
      }
      if (enemy.state === 'drop') {
        enemy.y = Math.min(enemy.anchorY, enemy.y + (behavior.dropSpeed || 1.2));
        if (enemy.y >= enemy.anchorY) enemy.state = 'hang';
      } else if (enemy.state === 'hang' && enemy.timer > (behavior.hangFrames || 100)) {
        enemy.state = 'retract';
      } else if (enemy.state === 'retract') {
        enemy.y = Math.max(Math.max(0, enemy.anchorY - 112), enemy.y - 1.6);
        if (enemy.y <= Math.max(0, enemy.anchorY - 112)) {
          enemy.y = enemy.anchorY;
          enemy.state = '';
          enemy.timer = 0;
        }
      }
      enemy.animationState = enemy.state === 'drop' ? 'drop' : 'hang';
    } else if (kind === 'aggressive-air-pursuit' || kind === 'air-patrol-placeholder' || kind === 'air-patrol') {
      const speed = Number(behavior.speed) || .8;
      const range = Number(behavior.pursuitRange) || (kind === 'aggressive-air-pursuit' ? 208 : 128);
      const dx = player.x + PLAYER_W / 2 - (enemy.x + width / 2);
      const dy = player.y + PLAYER_H / 2 - (enemy.y + height / 2);
      const pursuing = kind === 'aggressive-air-pursuit' && Math.abs(dx) < range;
      const variation = Math.sin((frame + enemy.anchorX * 3) / 13) * (Number(behavior.patternVariation) || .35);
      const vx = pursuing ? Math.sign(dx || 1) * speed : Math.sin((frame + enemy.anchorY) / 37) * speed;
      const vy = pursuing ? Math.max(-speed, Math.min(speed, dy * .025)) + variation : Math.sin((frame + enemy.anchorX) / 23) * speed * .55;
      enemy.x += Math.max(-speed * 1.6, Math.min(speed * 1.6, vx + variation * .35));
      enemy.y += vy;
      enemy.y = Math.max(0, Math.min(level.height * CELL - height, enemy.y));
      enemy.animationState = pursuing ? 'attack' : 'move';
    } else if (kind === 'blocking-drift') {
      enemy.x = enemy.anchorX + Math.sin(frame / 55 + enemy.anchorY) * (behavior.driftRange || 30);
      enemy.y = enemy.anchorY + Math.sin(frame / 19 + enemy.anchorX) * 4;
      enemy.animationState = 'move';
    } else if (kind === 'rhythmic-hop-patrol') {
      if (enemy.hopTimer === undefined) enemy.hopTimer = Math.floor((behavior.hopIntervalFrames || 64) * .5);
      enemy.hopTimer++;
      if (enemy.hopTimer >= (behavior.hopIntervalFrames || 64) && isEnemyGrounded(level, enemy)) {
        enemy.vy = Number(behavior.hopSpeed) || -2.2;
        enemy.hopTimer = 0;
      }
      groundPatrol(enemy, level, Number(behavior.speed) || .45, { turnAtPits: true, canHop: true,maxObstacleHeight:Number(behavior.maxObstacleHeightBlocks||1)*CELL,hopSpeed:Number(behavior.hopSpeed)||-2.2 });
    } else if (kind === 'patrol-hop') {
      groundPatrol(enemy, level, Number(behavior.speed) || .75, {
        turnAtPits: true, canHop: true,
        maxDropBlocks: Math.max(0, Number(behavior.maxObstacleHeightBlocks) || 1),
        maxObstacleHeight: Math.max(0, Number(behavior.maxObstacleHeightBlocks) || 1) * CELL,
        hopSpeed: Number(behavior.hopSpeed) || -2.4,
      });
    } else if (kind === 'charge-on-detect') {
      const detection = Math.max(1, Number(behavior.detectionRadiusBlocks) || 4) * CELL;
      const dx = player.x + PLAYER_W / 2 - (enemy.x + width / 2);
      if (enemy.recovery > 0) enemy.recovery--;
      else if (Math.abs(dx) <= detection && Math.abs(player.y - enemy.y) < 64) {
        enemy.direction = Math.sign(dx) || enemy.direction || 1;
        enemy.charging = true;
      }
      if (enemy.charging) {
        if (Math.abs(dx) <= detection) enemy.direction = Math.sign(dx) || enemy.direction || 1;
        const lead = enemy.direction > 0 ? enemy.x + width + 2 : enemy.x - 2;
        if (solidAt(level, lead, enemy.y + height - 2)) {
          enemy.charging = false;
          enemy.recovery = Number(behavior.recoveryFrames) || 48;
        } else {
          const floorAhead = hasGroundWithin(level, lead, enemy.y + height + 2, 0);
          if (!floorAhead && (enemy.vy || 0) === 0 && isEnemyGrounded(level, enemy)) enemy.vy = Number(behavior.gapJumpVelocity) || -2.8;
          enemy.x += enemy.direction * (Number(behavior.chargeSpeed) || 2.2);
          enemy.vy = Math.min(3, (enemy.vy || 0) + .22);
          enemy.y += enemy.vy;
          if (enemy.vy >= 0 && isEnemyGrounded(level, enemy)) {
            enemy.y = Math.floor((enemy.y + height) / CELL) * CELL - height;
            enemy.vy = 0;
          }
        }
      } else if (enemy.recovery === 0) groundPatrol(enemy, level, Number(behavior.patrolSpeed) || .3, { turnAtPits: true });
      enemy.animationState = enemy.charging ? 'charge' : 'move';
    } else if (kind === 'stationary-guard-placeholder') {
      enemy.animationState = 'idle';
    } else {
      groundPatrol(enemy, level, Number(behavior.speed) || .6, {
        turnAtPits: !behavior.fallIntoPits,
      });
    }

    if (enemy.y > level.height * CELL + 32) remove.add(enemy);
  }

  for (const enemy of level.objects) {
    if (enemy.type !== 'enemy' || remove.has(enemy)) continue;
    const behavior = enemy.behavior || {};
    const width = enemy.width || 16, height = enemy.height || 16;
    if (enemy.defeated) continue;
    if (!overlaps(player, enemy, PLAYER_W, PLAYER_H, width, height)) continue;
    {
      const previousY = Number(player.previousY ?? player.y - Math.max(0, player.vy));
      const previousVy = Number(player.previousVy ?? player.vy);
      const crossedEnemyTop = (previousVy > 0 || player.vy > 0) &&
        previousY + PLAYER_H <= enemy.y + 8 && player.y + PLAYER_H >= enemy.y;
      if (crossedEnemyTop) {
        enemy.health--;
        player.vy = -2.5;
        player.onGround = false;
        if (enemy.health <= 0) {
          enemy.defeated = true;
          enemy.animationState = 'defeated';
          enemy.vy = -2.8;
          enemy.defeatVx = Math.sign(enemy.x + width / 2 - (player.x + PLAYER_W / 2)) * .45;
          enemy.charging = false;
        }
      } else if (player.invulnerableFrames === 0 && behavior.damage !== false && behavior.damageOnContact !== false) {
        damagePlayer(player);
      } else if (player.invulnerableFrames === 0 && behavior.pushStrength) {
        player.vx += Math.sign(player.x - enemy.x || player.face) * Number(behavior.pushStrength);
      }
    }
  }
  if (remove.size) level.objects = level.objects.filter(object => !remove.has(object));
}

function stepBlueFlames(player, level) {
  const remaining = [];
  for (const flame of player.projectiles || []) {
    flame.x += flame.vx;
    flame.y += flame.vy;
    flame.vy += .035;
    flame.life--;
    let hit = flame.life <= 0 || flame.x < 0 || flame.x >= level.width * CELL || flame.y >= level.height * CELL || solidAt(level, flame.x + 4, flame.y + 4);
    if (!hit) {
      for (const enemy of level.objects) {
        if (enemy.type !== 'enemy' || enemy.defeated || !overlaps(flame, enemy, 8, 8, enemy.width || 16, enemy.height || 16)) continue;
        enemy.health = Math.max(1, Number(enemy.health ?? enemy.behavior?.health) || 1) - 1;
        if (enemy.health <= 0) {
          enemy.defeated = true;
          enemy.animationState = 'defeated';
          enemy.vy = -2.8;
          enemy.defeatVx = Math.sign(enemy.x + (enemy.width || 16) / 2 - (flame.x + 4)) * .45;
          enemy.charging = false;
        }
        hit = true;
        break;
      }
    }
    if (!hit) remaining.push(flame);
  }
  player.projectiles = remaining;
}

export function stepWorld(player, level, keys, frame = 0) {
  if (player.gameOver) {
    if (keys.has('Enter')) {
      player.gameOver = false;
      player.lives = 3;
      player.health = 3;
      player.checkpoint = { ...level.spawn };
      resetAtCheckpoint(player);
      return 'restarted';
    }
    return 'game-over';
  }
  const event = stepPlayer(player, level, keys);
  for (const door of level.objects) {
    if (door.type !== 'exit') continue;
    if (overlaps(player, door, PLAYER_W, PLAYER_H, door.width || 16, door.height || 32)) return 'level-complete';
  }
  for (const checkpoint of level.objects) {
    if (checkpoint.type !== 'checkpoint') continue;
    const trigger = { x: checkpoint.x, y: checkpoint.y, width: checkpoint.width || 16, height: checkpoint.height || 28 };
    if (overlaps(player, trigger, PLAYER_W, PLAYER_H, trigger.width, trigger.height)) {
      const tileX = Math.max(0, Math.min(level.width - 1, Math.floor((checkpoint.x + trigger.width / 2) / CELL)));
      let surfaceY = checkpoint.y + trigger.height;
      for (let row = Math.max(0, Math.floor(checkpoint.y / CELL)); row < level.height; row++) {
        if (level.tiles[row * level.width + tileX] > 0) { surfaceY = row * CELL; break; }
      }
      const point = { x: Math.max(0, checkpoint.x - 8), y: surfaceY - PLAYER_H };
      if (player.checkpoint.x !== point.x || player.checkpoint.y !== point.y) {
        player.checkpoint = point;
        checkpoint.activated = true;
      }
    }
  }
  stepEnemies(level, player, frame);
  stepBlueFlames(player, level);
  return event;
}
