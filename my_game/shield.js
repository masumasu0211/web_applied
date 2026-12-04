// 盾：持つもの・入れる・動かす・描く（足すものの形）
// 持つもの:SHIELD_RADIUS・SHIELD_SIZE・shield
// 毎回どう変えるか:resetShield・updateShield
// どう描くか:drawShield

const SHIELD_COUNT = 4;     // 盾の数
const SHIELD_RADIUS = 40;   // プレイヤーの中心からの距離（px）
const SHIELD_SIZE = 20;     // 盾の大きさ（当たり判定は四角）

// ① 入れる
const shield = { angle: 0, speed: 3 };

// 最初の値（★ main.js の resetGame から呼ばれる）
function resetShield() {
  shield.angle = 0;
}

// 盾の場所を、四角（x・y・w・h）の配列にして返す
function shieldsOf() {
  const list = [];
  const cx = player.x + player.w / 2;
  const cy = player.y + player.h / 2;
  for (let i = 0; i < SHIELD_COUNT; i++) {
    // i 番目の盾は、1周を盾の数で割った分ずつ、ずらす
    const a = shield.angle + (Math.PI * 2 / SHIELD_COUNT) * i;
    const x = cx + Math.cos(a) * SHIELD_RADIUS;
    const y = cy + Math.sin(a) * SHIELD_RADIUS;
    list.push({ x: x - SHIELD_SIZE / 2, y: y - SHIELD_SIZE / 2, w: SHIELD_SIZE, h: SHIELD_SIZE });
  }
  return list;
}

// ② 動かす（★ main.js の update から呼ばれる）
function updateShield(dt) {
  shield.angle = shield.angle + shield.speed * dt;

  // 4つの盾のどれかに当たった敵を倒す
  for (const s of shieldsOf()) {
    for (const enemy of enemies) {
      if (enemy.alive && aabb(s, enemy)) {
        enemy.alive = false;
        score = score + 1;
      }
    }
  }
  enemies = enemies.filter((enemy) => enemy.alive);
}

// ③ 描く（★ main.js の draw から呼ばれる）
function drawShield() {
  ctx.fillStyle = "skyblue";
  for (const s of shieldsOf()) {
    ctx.fillRect(s.x, s.y, s.w, s.h);
  }
}