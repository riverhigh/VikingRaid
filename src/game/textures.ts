import * as THREE from 'three';

export interface GameTextures {
  sailPlayer: THREE.CanvasTexture;
  sailRaider: THREE.CanvasTexture;
  sailKingdom: THREE.CanvasTexture;
  wood: THREE.CanvasTexture;
  stone: THREE.CanvasTexture;
  awning: THREE.CanvasTexture;
  shieldPlayer: THREE.CanvasTexture;
  shieldRaider: THREE.CanvasTexture;
  shieldKingdom: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
  waterFoam: THREE.CanvasTexture;
  dispose: () => void;
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  anisotropy: number,
  repeatX = 1,
  repeatY = 1,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

function makeSailTexture(
  stripeA: string,
  stripeB: string,
  emblemColor: string,
  anisotropy: number,
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  const stripes = 6;
  const sw = c.width / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? stripeA : stripeB;
    ctx.fillRect(i * sw, 0, sw + 1, c.height);
  }
  ctx.fillStyle = 'rgba(0,0,0,0.06)';
  for (let y = 0; y < c.height; y += 6) {
    ctx.fillRect(0, y, c.width, 1);
  }
  ctx.strokeStyle = 'rgba(40,26,14,0.45)';
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, c.width - 10, c.height - 10);
  ctx.save();
  ctx.translate(c.width / 2, c.height / 2);
  ctx.strokeStyle = emblemColor;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(0, -48);
  ctx.lineTo(36, 0);
  ctx.lineTo(0, 48);
  ctx.lineTo(-36, 0);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
  return finalizeTexture(c, anisotropy);
}

function makeAwningTexture(anisotropy: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#b83c2a' : '#efe6d2';
    ctx.fillRect(i * 16, 0, 16, 128);
  }
  return finalizeTexture(c, anisotropy);
}

function makeWoodTexture(anisotropy: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#7c5534';
  ctx.fillRect(0, 0, 256, 256);
  const planks = 6;
  const ph = 256 / planks;
  for (let i = 0; i < planks; i++) {
    const shade = (i % 2 === 0 ? 12 : -8) + Math.floor(Math.sin(i * 3.1) * 10);
    ctx.fillStyle = `rgb(${124 + shade}, ${85 + Math.floor(shade * 0.7)}, ${52 + Math.floor(shade * 0.5)})`;
    ctx.fillRect(0, i * ph, 256, ph - 2);
    ctx.fillStyle = 'rgba(30, 18, 10, 0.35)';
    ctx.fillRect(0, (i + 1) * ph - 2, 256, 2);
    ctx.fillStyle = 'rgba(255, 225, 185, 0.08)';
    for (let g = 0; g < 6; g++) {
      ctx.fillRect(0, i * ph + 5 + g * 6, 256, 1.5);
    }
  }
  return finalizeTexture(c, anisotropy, 2, 2);
}

function makeStoneTexture(anisotropy: number): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#5c6469';
  ctx.fillRect(0, 0, 256, 256);
  const rows = 8;
  const rh = 256 / rows;
  for (let r = 0; r < rows; r++) {
    const offset = r % 2 === 0 ? 0 : 32;
    for (let col = -1; col < 5; col++) {
      const bx = col * 64 + offset;
      const by = r * rh;
      const tone = 110 + ((r * 13 + col * 29) % 34) - 17;
      ctx.fillStyle = `rgb(${tone}, ${tone + 4}, ${tone + 8})`;
      ctx.fillRect(bx + 2, by + 2, 60, rh - 4);
    }
  }
  return finalizeTexture(c, anisotropy, 2, 2);
}

function makeShieldTexture(
  colA: string,
  colB: string,
  rim: string,
  anisotropy: number,
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  const cx = 64;
  const cy = 64;
  const sectors = 8;
  for (let i = 0; i < sectors; i++) {
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, 62, (i / sectors) * Math.PI * 2, ((i + 1) / sectors) * Math.PI * 2);
    ctx.closePath();
    ctx.fillStyle = i % 2 === 0 ? colA : colB;
    ctx.fill();
  }
  ctx.strokeStyle = rim;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(cx, cy, 57, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#8b9399';
  ctx.beginPath();
  ctx.arc(cx, cy, 13, 0, Math.PI * 2);
  ctx.fill();
  return finalizeTexture(c, anisotropy);
}

function makeContactShadowTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
  g.addColorStop(0, 'rgba(10, 16, 20, 0.52)');
  g.addColorStop(0.55, 'rgba(10, 16, 20, 0.2)');
  g.addColorStop(1, 'rgba(10, 16, 20, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function makeFoamTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0, 'rgba(240, 250, 255, 0.85)');
  g.addColorStop(0.6, 'rgba(205, 232, 245, 0.35)');
  g.addColorStop(1, 'rgba(205, 232, 245, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createGameTextures(maxAnisotropy: number): GameTextures {
  const aniso = Math.min(8, Math.max(1, maxAnisotropy));
  const sailPlayer = makeSailTexture('#efe6d2', '#b83227', '#2b1e16', aniso);
  const sailRaider = makeSailTexture('#2b2f35', '#7f2321', '#e0b050', aniso);
  const sailKingdom = makeSailTexture('#1d4b73', '#efe6d2', '#e0b050', aniso);
  const wood = makeWoodTexture(aniso);
  const stone = makeStoneTexture(aniso);
  const awning = makeAwningTexture(aniso);
  const shieldPlayer = makeShieldTexture('#b83227', '#efe6d2', '#6a4b32', aniso);
  const shieldRaider = makeShieldTexture('#2d3338', '#8d2f23', '#494e52', aniso);
  const shieldKingdom = makeShieldTexture('#214f74', '#d4a238', '#3c434a', aniso);
  const contactShadow = makeContactShadowTexture();
  const waterFoam = makeFoamTexture();

  return {
    sailPlayer,
    sailRaider,
    sailKingdom,
    wood,
    stone,
    awning,
    shieldPlayer,
    shieldRaider,
    shieldKingdom,
    contactShadow,
    waterFoam,
    dispose() {
      sailPlayer.dispose();
      sailRaider.dispose();
      sailKingdom.dispose();
      wood.dispose();
      stone.dispose();
      awning.dispose();
      shieldPlayer.dispose();
      shieldRaider.dispose();
      shieldKingdom.dispose();
      contactShadow.dispose();
      waterFoam.dispose();
    },
  };
}
