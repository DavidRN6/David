// Coordinates in the original black-polo portrait. Positive Y points down.
export const width = 824;
export const height = 968;

function smooth(t) {
  const a = Math.min(1, Math.max(0, t));
  return a * a * (3 - 2 * a);
}

export function makeVertex(u, v) {
  const x = u - width / 2;
  const y = v - 285;
  const headWeight = smooth((607 - v) / 123);
  // A shallow, continuous skull profile. Keep the glasses almost planar
  // across both lenses and curve the sides gradually toward the ears.
  const side = smooth((Math.abs(x) - 65) / 151);
  const brow = smooth((170 - v) / 205);
  const jaw = smooth((v - 388) / 202);
  const nose = Math.exp(-((x / 43) ** 2 + ((v - 339) / 47) ** 2));
  const headDepth = 151 - side * 110 - brow * 81 - jaw * 72 + 16 * nose;
  const chestDepth = 90 * Math.max(0, 1 - (x / 420) ** 2);
  return { x, y, headWeight, headDepth, chestDepth, lift: smooth((height - v) / 430) };
}

export function poseVertex(vertex, head, torso) {
  const { x, y, headWeight: w, headDepth: z, chestDepth, lift } = vertex;
  const yaw = head.x * .33;
  const pitch = head.y * .225;
  const turn = torso.x * .065;
  const depth = z * Math.cos(yaw) - x * Math.sin(yaw);
  const hx = x * Math.cos(yaw) + z * Math.sin(yaw);
  const hy = 99 + (y - 99) * Math.cos(pitch) + depth * Math.sin(pitch);
  const hz = depth * Math.cos(pitch) - (y - 99) * Math.sin(pitch);
  const tx = x * Math.cos(turn) + chestDepth * Math.sin(turn);
  const ty = y + lift * (torso.y * 5 + x * torso.x * .012);
  return [
    hx * w + tx * (1 - w) + torso.x * 7 * lift,
    hy * w + ty * (1 - w),
    hz * w + (chestDepth * Math.cos(turn) - x * Math.sin(turn)) * (1 - w),
  ];
}

// Clip the original eye texture inside the lids. The iris and catchlight
// travel together, leaving the rims, lashes and the expression untouched.
const lids = [
  [341, 274, [306,280, 319,254, 359,252, 374,281, 356,293, 324,295]],
  [483, 274, [450,281, 464,252, 505,254, 517,280, 501,295, 467,293]],
];

export function drawEyes(ctx, gaze, image) {
  if (gaze.x === 0 && gaze.y === 0) return;
  for (const [cx, cy, p] of lids) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(p[0], p[1]);
    ctx.bezierCurveTo(...p.slice(2, 8));
    ctx.bezierCurveTo(...p.slice(8), p[0], p[1]);
    ctx.clip();
    const white = ctx.createRadialGradient(cx, cy + 7, 4, cx, cy, 36);
    white.addColorStop(0, "#e4d4c8");
    white.addColorStop(.65, "#cab8ac");
    white.addColorStop(1, "#7e5442");
    // Fade the replacement whites in over the first few pixels of travel.
    ctx.globalAlpha = smooth(Math.hypot(gaze.x, gaze.y) * 6);
    ctx.fillStyle = white;
    ctx.fillRect(cx - 40, cy - 25, 80, 52);
    ctx.globalAlpha = 1;
    const x = cx + gaze.x * 9;
    const y = cy + gaze.y * 5;
    ctx.beginPath();
    ctx.ellipse(x, y, 17, 16.5, 0, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(image, cx - 18, cy - 17, 36, 34, x - 18, y - 17, 36, 34);
    ctx.restore();
  }
}
