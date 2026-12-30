import { useEffect, useRef, useState } from 'react';
import { MinimapSnapshot, SKAGEN_HARBOR_SHIFT_Z } from '../game/types';

interface MinimapProps {
  data: MinimapSnapshot;
}

export function Minimap({ data }: MinimapProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [zoomMode, setZoomMode] = useState<'auto' | 'island' | 'sea'>('auto');

  const onSkagenLand =
    data.mode === 'land' &&
    Math.abs(data.playerX) < 285 &&
    data.playerZ > -310 &&
    data.playerZ < 230 + SKAGEN_HARBOR_SHIFT_Z;
  const isIslandView =
    zoomMode === 'island' ? true : zoomMode === 'sea' ? false : onSkagenLand;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Sea background
    ctx.fillStyle = '#122f40';
    ctx.fillRect(0, 0, w, h);

    // Projection helpers
    let toX: (wx: number) => number;
    let toY: (wz: number) => number;
    let scale: number;

    if (isIslandView) {
      // Focused Skagen map: elongated north-south layout including the extended harbor road
      scale = 0.23;
      toX = (wx: number) => w * 0.5 + wx * scale;
      toY = (wz: number) => h * 0.45 + (wz - SKAGEN_HARBOR_SHIFT_Z * 0.25) * scale;
    } else {
      // Full open-sea archipelago: roughly [-896..868] x [-1188..640]
      scale = 0.068;
      toX = (wx: number) => w * 0.5 + wx * scale;
      toY = (wz: number) => h * 0.5 + (wz + 320) * scale;
    }

    // Subtle compass ring
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx.stroke();

    // Cardinal N marker
    ctx.fillStyle = 'rgba(232, 242, 248, 0.55)';
    ctx.font = 'bold 9px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('N', w * 0.5, 11);

    // Sea rocks
    ctx.fillStyle = '#4e5d66';
    for (const r of data.rocks) {
      const rx = toX(r.x);
      const ry = toY(r.z);
      if (rx < -12 || rx > w + 12 || ry < -12 || ry > h + 12) continue;
      ctx.beginPath();
      ctx.arc(rx, ry, Math.max(1.8, r.r * scale), 0, Math.PI * 2);
      ctx.fill();
    }

    // Islands
    for (const isl of data.islands) {
      const ix = toX(isl.x);
      const iy = toY(isl.z);
      const ir = Math.max(5.5, isl.radius * scale * 0.92);
      if (ix + ir < 0 || ix - ir > w || iy + ir < 0 || iy - ir > h) continue;

      if (isl.id === 'skagen') {
        const northY = toY(-295);
        const southY = toY(212 + SKAGEN_HARBOR_SHIFT_Z);
        const midY = (northY + southY) * 0.5;
        const radX = 270 * scale;
        const radY = (southY - northY) * 0.5;
        if (isIslandView) {
          ctx.fillStyle = '#c5b082';
          ctx.beginPath();
          ctx.ellipse(ix, midY, radX + 2.2, radY + 2.2, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#537342';
        } else {
          ctx.fillStyle = isl.owner === 'player' ? '#b84a36' : '#4f624c';
        }
        ctx.beginPath();
        ctx.ellipse(ix, midY, Math.max(5.5, radX), Math.max(6.5, radY), 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle =
          isl.owner === 'player'
            ? '#b84a36'
            : isl.owner === 'kingdom'
              ? '#245880'
              : '#4f624c';
        ctx.beginPath();
        ctx.arc(ix, iy, ir, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.strokeStyle = isl.underAttack
        ? '#f0b848'
        : isl.owner === 'player'
          ? '#f0c36a'
          : 'rgba(255,255,255,0.22)';
      ctx.lineWidth = isl.underAttack ? 2 : 1;
      ctx.stroke();

      // Tax or chest dots on Sea Chart
      if (!isIslandView) {
        if (isl.owner === 'player' && isl.hasTax) {
          ctx.fillStyle = '#f2c14e';
          ctx.fillRect(ix - 2, iy - 2, 4, 4);
        } else if (isl.owner !== 'player' && isl.chestsLeft > 0) {
          ctx.fillStyle = '#e8c468';
          ctx.beginPath();
          ctx.arc(ix, iy, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Skagen landmarks (safe house, pen, market, deep forest, harbor)
    if (data.landmarks) {
      const { safeHouse, pen, market, forest } = data.landmarks;

      if (isIslandView) {
        // Grand wide Kingsroad (0, 192) -> Earl's Compound Gate (0, -24) expanded west to x = -35 (z: -24..86)
        ctx.save();
        ctx.globalAlpha = 0.72;
        ctx.fillStyle = '#ccae7a';
        ctx.beginPath();
        const krLeftMain = toX(-13);
        const krRightMain = toX(13);
        const krLeftWest = toX(-35);
        ctx.rect(krLeftMain, toY(-24), krRightMain - krLeftMain, toY(192 + SKAGEN_HARBOR_SHIFT_Z) - toY(-24));
        ctx.rect(krLeftWest, toY(-24), krLeftMain - krLeftWest, toY(86) - toY(-24));
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = 'rgba(204, 174, 122, 0.62)';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(toX(0), toY(-24));
        ctx.lineTo(toX(0), toY(-140));
        ctx.moveTo(toX(-95), toY(20));
        ctx.lineTo(toX(0), toY(20));
        ctx.moveTo(toX(-61), toY(152 + SKAGEN_HARBOR_SHIFT_Z));
        ctx.lineTo(toX(79), toY(152 + SKAGEN_HARBOR_SHIFT_Z));
        ctx.moveTo(toX(0), toY(78));
        ctx.lineTo(toX(95), toY(78));
        ctx.stroke();

        // Dedicated enlarged homestead property fence shifted west of Kingsroad (x: -162..-35, z: -18..62, East Gate z: 14..26)
        // plus connecting west Kingsroad boundary edges to Earl's south wall (-24) and Tavern north fence (86)
        ctx.save();
        ctx.strokeStyle = 'rgba(232, 196, 132, 0.85)';
        ctx.lineWidth = 1.15;
        ctx.setLineDash([3, 2]);
        ctx.beginPath();
        ctx.moveTo(toX(-35), toY(14));
        ctx.lineTo(toX(-35), toY(-24));
        ctx.moveTo(toX(-35), toY(-18));
        ctx.lineTo(toX(-162), toY(-18));
        ctx.lineTo(toX(-162), toY(62));
        ctx.lineTo(toX(-35), toY(62));
        ctx.moveTo(toX(-35), toY(86));
        ctx.lineTo(toX(-35), toY(26));
        ctx.stroke();
        ctx.restore();

        // Joined Earl's Town House & enlarged Barracks compound (x: -63..35, z: -74..-24, Kingsroad Gate x: -14..14)
        ctx.save();
        ctx.strokeStyle = 'rgba(246, 200, 95, 0.88)';
        ctx.lineWidth = 1.15;
        ctx.setLineDash([3, 2]);
        ctx.beginPath();
        ctx.moveTo(toX(-14), toY(-24));
        ctx.lineTo(toX(-63), toY(-24));
        ctx.lineTo(toX(-63), toY(-74));
        ctx.lineTo(toX(35), toY(-74));
        ctx.lineTo(toX(35), toY(-24));
        ctx.lineTo(toX(14), toY(-24));
        ctx.stroke();
        ctx.restore();

        // Deep forest canopy patch (north)
        const fx = toX(forest.x);
        const fy = toY(forest.z);
        ctx.fillStyle = 'rgba(27, 56, 30, 0.9)';
        ctx.beginPath();
        ctx.ellipse(fx, fy, 34, 14, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(118, 176, 108, 0.5)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = '#bfe6b0';
        ctx.font = 'bold 9px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('F', fx, fy + 0.5);

        // Harbor dock tip (south)
        const dx = toX(0);
        const dy = toY(198 + SKAGEN_HARBOR_SHIFT_Z);
        ctx.fillStyle = '#9b7b4e';
        ctx.fillRect(dx - 3, dy - 7, 6, 14);

        // Harbor Well dot
        if (data.landmarks.harborWell) {
          ctx.fillStyle = '#5ec4ee';
          ctx.beginPath();
          ctx.arc(toX(data.landmarks.harborWell.x), toY(data.landmarks.harborWell.z), 3, 0, Math.PI * 2);
          ctx.fill();
        }

        // Homestead Campfire dot
        if (data.landmarks.campfire) {
          ctx.fillStyle = '#ff8b3d';
          ctx.beginPath();
          ctx.arc(toX(data.landmarks.campfire.x), toY(data.landmarks.campfire.z), 2.8, 0, Math.PI * 2);
          ctx.fill();
        }

        // Harbor Task Board marker (gold pin)
        if (data.landmarks.taskBoard) {
          const tbx = toX(data.landmarks.taskBoard.x);
          const tby = toY(data.landmarks.taskBoard.z);
          ctx.fillStyle = '#eab308';
          ctx.fillRect(tbx - 3.5, tby - 3.5, 7, 7);
          ctx.strokeStyle = '#1c1508';
          ctx.lineWidth = 0.8;
          ctx.strokeRect(tbx - 3.5, tby - 3.5, 7, 7);
        }

        // Safe House marker (emerald/gold square + H)
        const hx = toX(safeHouse.x);
        const hy = toY(safeHouse.z);
        ctx.fillStyle = '#1f7a53';
        ctx.fillRect(hx - 7, hy - 7, 14, 14);
        ctx.strokeStyle = '#f2d382';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(hx - 7, hy - 7, 14, 14);
        ctx.fillStyle = '#fff9eb';
        ctx.font = 'bold 9px sans-serif';
        ctx.fillText('H', hx, hy + 0.5);

        // Animal Pen marker (warm tan square)
        const pxPen = toX(pen.x);
        const pyPen = toY(pen.z);
        ctx.fillStyle = '#a67b43';
        ctx.fillRect(pxPen - 4.5, pyPen - 4.5, 9, 9);
        ctx.strokeStyle = '#f2e1b8';
        ctx.lineWidth = 1;
        ctx.strokeRect(pxPen - 4.5, pyPen - 4.5, 9, 9);

        // Fish Pond marker (light-blue oval + P)
        if (data.landmarks.pond) {
          const pndX = toX(data.landmarks.pond.x);
          const pndY = toY(data.landmarks.pond.z);
          ctx.fillStyle = '#2b88ad';
          ctx.beginPath();
          ctx.ellipse(pndX, pndY, 5.5, 4.2, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#a8e4fa';
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Blacksmith Compound marker (copper-orange square + B)
        const bx = toX(data.landmarks.smith.x);
        const by = toY(data.landmarks.smith.z);
        ctx.fillStyle = '#c45b24';
        ctx.fillRect(bx - 6.5, by - 6.5, 13, 13);
        ctx.strokeStyle = '#ffd19c';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(bx - 6.5, by - 6.5, 13, 13);
        ctx.fillStyle = '#fff5e6';
        ctx.font = 'bold 8.5px sans-serif';
        ctx.fillText('B', bx, by + 0.5);

        // Market marker (amber diamond + M)
        const mx = toX(market.x);
        const my = toY(market.z);
        ctx.fillStyle = '#d98a1c';
        ctx.beginPath();
        ctx.moveTo(mx, my - 8.5);
        ctx.lineTo(mx + 8.5, my);
        ctx.lineTo(mx, my + 8.5);
        ctx.lineTo(mx - 8.5, my);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#fff0c2';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.fillStyle = '#1c1508';
        ctx.font = 'bold 8.5px sans-serif';
        ctx.fillText('M', mx, my + 0.5);

        // Traveling Merchant Orik marker (teal circle + T)
        if (data.landmarks.merchant) {
          const ox = toX(data.landmarks.merchant.x);
          const oy = toY(data.landmarks.merchant.z);
          ctx.fillStyle = '#1d8a8a';
          ctx.beginPath();
          ctx.arc(ox, oy, 6.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#f7cf68';
          ctx.lineWidth = 1.2;
          ctx.stroke();
          ctx.fillStyle = '#fff9eb';
          ctx.font = 'bold 8px sans-serif';
          ctx.fillText('T', ox, oy + 0.5);
        }

        // Butcher Store marker (crimson square + K)
        if (data.landmarks.butcher) {
          const btx = toX(data.landmarks.butcher.x);
          const bty = toY(data.landmarks.butcher.z);
          ctx.fillStyle = '#9e2620';
          ctx.fillRect(btx - 5.5, bty - 5.5, 11, 11);
          ctx.strokeStyle = '#f7dcd4';
          ctx.lineWidth = 1.1;
          ctx.strokeRect(btx - 5.5, bty - 5.5, 11, 11);
          ctx.fillStyle = '#fff5f2';
          ctx.font = 'bold 8px sans-serif';
          ctx.fillText('K', btx, bty + 0.5);
        }

        // Chicken Coop tiny dot near farmstead
        if (data.landmarks.coop) {
          const cpx = toX(data.landmarks.coop.x);
          const cpy = toY(data.landmarks.coop.z);
          ctx.fillStyle = '#e0b84e';
          ctx.fillRect(cpx - 3, cpy - 3, 6, 6);
        }

        // Player Horse Stable marker near farmstead (brown rectangle + h)
        if (data.landmarks.horseStable) {
          const hsx = toX(data.landmarks.horseStable.x);
          const hsy = toY(data.landmarks.horseStable.z);
          ctx.fillStyle = '#7a5230';
          ctx.fillRect(hsx - 4.5, hsy - 3.5, 9, 7);
          ctx.strokeStyle = '#f2d382';
          ctx.lineWidth = 1;
          ctx.strokeRect(hsx - 4.5, hsy - 3.5, 9, 7);
        }

        // Horse & Wagon Stable marker (brown square + S)
        if (data.landmarks.stable) {
          const stx = toX(data.landmarks.stable.x);
          const sty = toY(data.landmarks.stable.z);
          ctx.fillStyle = '#6b4728';
          ctx.fillRect(stx - 5.5, sty - 5.5, 11, 11);
          ctx.strokeStyle = '#f0d7b4';
          ctx.lineWidth = 1.1;
          ctx.strokeRect(stx - 5.5, sty - 5.5, 11, 11);
          ctx.fillStyle = '#fff7eb';
          ctx.font = 'bold 8px sans-serif';
          ctx.fillText('S', stx, sty + 0.5);
        }

        // Mead Hall Tavern marker (amber-red square + V)
        if (data.landmarks.tavern) {
          const tvx = toX(data.landmarks.tavern.x);
          const tvy = toY(data.landmarks.tavern.z);
          ctx.fillStyle = '#8f3926';
          ctx.fillRect(tvx - 6, tvy - 6, 12, 12);
          ctx.strokeStyle = '#f7cf68';
          ctx.lineWidth = 1.2;
          ctx.strokeRect(tvx - 6, tvy - 6, 12, 12);
          ctx.fillStyle = '#fff6e0';
          ctx.font = 'bold 8px sans-serif';
          ctx.fillText('V', tvx, tvy + 0.5);
        }

        // Earl's Town House marker (gold-trimmed crimson hall + E)
        if (data.landmarks.earlHall) {
          const ehx = toX(data.landmarks.earlHall.x);
          const ehy = toY(data.landmarks.earlHall.z);
          ctx.fillStyle = '#7d1f1f';
          ctx.fillRect(ehx - 8, ehy - 6, 16, 12);
          ctx.strokeStyle = '#f6c85f';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(ehx - 8, ehy - 6, 16, 12);
          ctx.fillStyle = '#fff5d6';
          ctx.font = 'bold 8.5px sans-serif';
          ctx.fillText('E', ehx, ehy + 0.5);
        }

        // Harbor Watchtower marker (timber square + W)
        if (data.landmarks.watchtower) {
          const wtx = toX(data.landmarks.watchtower.x);
          const wty = toY(data.landmarks.watchtower.z);
          ctx.fillStyle = '#5c4632';
          ctx.fillRect(wtx - 4.5, wty - 4.5, 9, 9);
          ctx.strokeStyle = '#e5cfa0';
          ctx.lineWidth = 1.1;
          ctx.strokeRect(wtx - 4.5, wty - 4.5, 9, 9);
          ctx.fillStyle = '#fff7e6';
          ctx.font = 'bold 7.5px sans-serif';
          ctx.fillText('W', wtx, wty + 0.5);
        }

        // Town Barracks marker (crimson/slate square + R)
        if (data.landmarks.barracks) {
          const rkx = toX(data.landmarks.barracks.x);
          const rky = toY(data.landmarks.barracks.z);
          ctx.fillStyle = '#6f2630';
          ctx.fillRect(rkx - 6, rky - 5.5, 12, 11);
          ctx.strokeStyle = '#d9dee3';
          ctx.lineWidth = 1.2;
          ctx.strokeRect(rkx - 6, rky - 5.5, 12, 11);
          ctx.fillStyle = '#fff5f5';
          ctx.font = 'bold 8px sans-serif';
          ctx.fillText('R', rkx, rky + 0.5);
          // Captain Olaf standing right in front of the Barracks yard
          const oxOlaf = toX(data.landmarks.barracks.x);
          const oyOlaf = toY(data.landmarks.barracks.z + 16.5);
          ctx.fillStyle = '#ffd24c';
          ctx.beginPath();
          ctx.arc(oxOlaf, oyOlaf, 2.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#1c1508';
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      } else {
        // Tiny colored dots on full sea chart
        ctx.fillStyle = '#4ad18c';
        ctx.fillRect(toX(safeHouse.x) - 2, toY(safeHouse.z) - 2, 4, 4);
        ctx.fillStyle = '#f2b13c';
        ctx.fillRect(toX(market.x) - 2, toY(market.z) - 2, 4, 4);
      }
    }

    // Enemy ships
    if (!isIslandView) {
      ctx.fillStyle = '#e05344';
      for (const es of data.enemyShips) {
        ctx.beginPath();
        ctx.arc(toX(es.x), toY(es.z), 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Golden tutorial navigation path & pulsing waypoint arrow
    const target = data.tutorialTarget;
    const px = toX(data.mode === 'sail' ? data.shipX : data.playerX);
    const py = toY(data.mode === 'sail' ? data.shipZ : data.playerZ);
    if (target && isIslandView) {
      const tx = Math.max(10, Math.min(w - 10, toX(target.x)));
      const ty = Math.max(10, Math.min(h - 10, toY(target.z)));
      ctx.save();
      ctx.strokeStyle = '#ffd54f';
      ctx.lineWidth = 2.1;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(Math.max(8, Math.min(w - 8, px)), Math.max(8, Math.min(h - 8, py)));
      ctx.lineTo(tx, ty);
      ctx.stroke();
      ctx.setLineDash([]);

      // Directional golden arrow pointing along the path near the target
      const ang = Math.atan2(ty - py, tx - px);
      ctx.translate(tx, ty);
      ctx.fillStyle = '#fbbf24';
      ctx.strokeStyle = '#1c1508';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, 5.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.rotate(ang);
      ctx.fillStyle = '#fff8d6';
      ctx.beginPath();
      ctx.moveTo(8, 0);
      ctx.lineTo(2.5, -3.5);
      ctx.lineTo(2.5, 3.5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Player / ship directional arrow
    const yaw = data.mode === 'sail' ? data.shipYaw : data.playerYaw;
    ctx.save();
    ctx.translate(Math.max(8, Math.min(w - 8, px)), Math.max(8, Math.min(h - 8, py)));
    ctx.rotate(-yaw + Math.PI);
    ctx.fillStyle = '#fff8e8';
    ctx.strokeStyle = '#14191f';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -6.5);
    ctx.lineTo(4.5, 4.5);
    ctx.lineTo(-4.5, 4.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Wind arrow (only relevant on Sea Chart)
    if (!isIslandView) {
      ctx.save();
      ctx.translate(w - 17, 17);
      ctx.rotate(-data.windAngle + Math.PI);
      ctx.strokeStyle = 'rgba(200, 232, 250, 0.85)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, 6.5);
      ctx.lineTo(0, -6.5);
      ctx.moveTo(-3.2, -3.2);
      ctx.lineTo(0, -6.5);
      ctx.lineTo(3.2, -3.2);
      ctx.stroke();
      ctx.restore();
    }
  }, [data, isIslandView]);

  const cycleZoom = () => {
    setZoomMode((prev) => {
      const currentIsIsland =
        prev === 'island' ? true : prev === 'sea' ? false : onSkagenLand;
      return currentIsIsland ? 'sea' : 'island';
    });
  };

  return (
    <div
      className="rounded-md overflow-hidden border border-white/15 shadow-lg w-[104px] lg:w-[138px] shrink-0 self-end"
      style={{ backgroundColor: 'rgba(14, 18, 24, 0.9)' }}
    >
      <button
        type="button"
        onClick={cycleZoom}
        onPointerDown={(e) => e.stopPropagation()}
        className="block cursor-pointer focus:outline-none"
        title="Tap to switch Island / Sea Chart"
        aria-label="Toggle minimap zoom"
      >
        <canvas
          ref={canvasRef}
          width={156}
          height={156}
          className="block w-[104px] h-[104px] lg:w-[138px] lg:h-[138px]"
        />
      </button>
      <div className="flex items-center justify-between gap-1 px-1.5 py-0.5 text-[8.5px] lg:text-[9.5px] text-stone-300 border-t border-white/10">
        {isIslandView ? (
          <span className="truncate">
            H·E·R·M
          </span>
        ) : (
          <span className="tabular-nums text-amber-300 truncate">
            {data.islands.filter((i) => i.owner === 'player').length}/{data.islands.length} Held
          </span>
        )}
        <button
          type="button"
          onClick={cycleZoom}
          onPointerDown={(e) => e.stopPropagation()}
          className="text-sky-300 hover:text-sky-200 font-semibold shrink-0 cursor-pointer"
        >
          {isIslandView ? 'Sea' : 'Home'}
        </button>
      </div>
    </div>
  );
}
