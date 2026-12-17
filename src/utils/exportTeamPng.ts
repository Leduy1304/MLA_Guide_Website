import { getHeroById } from '../data/heroes';
import { analyzeTeam } from './resonance';
import type { Faction, FormationSlotKey, Lang } from '../types';

const FACTION_HEX: Record<Faction, string> = {
  Elemental: '#22c55e',
  Tech: '#38bdf8',
  Martial: '#f43f5e',
  Light: '#fbbf24',
  Dark: '#a855f7',
  Order: '#facc15',
  Chaos: '#fb7185',
  Astral: '#818cf8',
};

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function exportTeamAsPng(options: {
  title: string;
  subtitle?: string;
  slots: Record<FormationSlotKey, string | null>;
  lang: Lang;
}) {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  // Preload local same-origin portraits for all slotted heroes
  const slotHeroIds = Object.values(options.slots).filter((id): id is string => Boolean(id));
  const portraitEntries = await Promise.all(
    slotHeroIds.map(async (id) => {
      const hero = getHeroById(id);
      const src = hero?.imageUrl ?? `${import.meta.env.BASE_URL}images/heroes/${id}.webp`;
      const img = await loadImage(src);
      return [id, img] as const;
    })
  );
  const portraitMap = new Map<string, HTMLImageElement | null>(portraitEntries);

  const width = 1200;
  const height = 680;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Midnight Background Gradient
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#090e1a');
  bg.addColorStop(0.55, '#0f172a');
  bg.addColorStop(1, '#111829');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Top gold accent strip
  const goldGrad = ctx.createLinearGradient(0, 0, width, 0);
  goldGrad.addColorStop(0, '#f5b82e');
  goldGrad.addColorStop(0.5, '#fde68a');
  goldGrad.addColorStop(1, '#d97706');
  ctx.fillStyle = goldGrad;
  ctx.fillRect(0, 0, width, 6);

  // Header brand + title
  ctx.fillStyle = '#f5b82e';
  ctx.font = '700 15px "Be Vietnam Pro", Inter, sans-serif';
  ctx.fillText('MLA CODEX VN • FORMATION CARD', 44, 48);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 30px "Be Vietnam Pro", Inter, sans-serif';
  ctx.fillText(options.title.slice(0, 56), 44, 88);

  if (options.subtitle) {
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 16px "Be Vietnam Pro", Inter, sans-serif';
    ctx.fillText(options.subtitle.slice(0, 88), 44, 118);
  }

  // Formation 3-column Back / Mid / Front layout
  const cols: { label: string; keys: FormationSlotKey[]; x: number }[] = [
    {
      label: options.lang === 'vi' ? 'HÀNG SAU (BACK)' : 'BACK ROW',
      keys: ['backTop', 'backBot'],
      x: 44,
    },
    {
      label: options.lang === 'vi' ? 'HÀNG GIỮA (MID)' : 'MID ROW',
      keys: ['midTop', 'midBot'],
      x: 416,
    },
    {
      label: options.lang === 'vi' ? 'TIỀN TUYẾN (FRONT)' : 'FRONT ROW',
      keys: ['front'],
      x: 788,
    },
  ];

  const colW = 352;
  cols.forEach((col) => {
    ctx.fillStyle = '#8b9bb4';
    ctx.font = '700 13px "Be Vietnam Pro", Inter, sans-serif';
    ctx.fillText(col.label, col.x, 160);

    col.keys.forEach((slotKey, idx) => {
      const y = col.keys.length === 1 ? 248 : 178 + idx * 140;
      const cardH = 122;
      const hero = getHeroById(options.slots[slotKey]);

      roundRect(ctx, col.x, y, colW, cardH, 14);
      ctx.fillStyle = '#141e33';
      ctx.fill();
      ctx.lineWidth = hero?.rarity === 'UR' ? 2 : 1;
      ctx.strokeStyle = hero?.rarity === 'UR' ? '#f5b82e' : '#26344e';
      ctx.stroke();

      if (!hero) {
        ctx.fillStyle = '#64748b';
        ctx.font = '600 16px "Be Vietnam Pro", Inter, sans-serif';
        ctx.fillText(options.lang === 'vi' ? '(Trống)' : '(Empty)', col.x + 24, y + 66);
        return;
      }

      // Avatar Box (real portrait with monogram fallback)
      const primaryColor = FACTION_HEX[hero.factions[0]];
      const secondaryColor = FACTION_HEX[hero.factions[1] ?? hero.factions[0]];
      const avX = col.x + 18;
      const avY = y + 21;
      const avSize = 80;

      roundRect(ctx, avX, avY, avSize, avSize, 14);
      const avGrad = ctx.createLinearGradient(avX, avY, avX + avSize, avY + avSize);
      avGrad.addColorStop(0, primaryColor);
      avGrad.addColorStop(1, secondaryColor);
      ctx.fillStyle = avGrad;
      ctx.fill();

      const portrait = portraitMap.get(hero.id);
      if (portrait) {
        ctx.save();
        roundRect(ctx, avX, avY, avSize, avSize, 14);
        ctx.clip();
        ctx.drawImage(portrait, avX, avY, avSize, avSize);
        ctx.restore();
      } else {
        const initials = hero.name
          .split(' ')
          .map((w) => w[0])
          .join('')
          .slice(0, 2)
          .toUpperCase();
        ctx.fillStyle = '#090e1a';
        ctx.font = '800 26px "Be Vietnam Pro", Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(initials, avX + avSize / 2, avY + 49);
        ctx.textAlign = 'left';
      }

      roundRect(ctx, avX, avY, avSize, avSize, 14);
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = hero.rarity === 'UR' ? '#fde68a' : '#e2e8f0';
      ctx.stroke();

      // Tier pill on avatar
      roundRect(ctx, avX + avSize - 32, avY + avSize - 22, 34, 22, 6);
      ctx.fillStyle = hero.pveTier === 'S+' ? '#f5b82e' : '#0f172a';
      ctx.fill();
      ctx.strokeStyle = '#f5b82e';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = hero.pveTier === 'S+' ? '#090e1a' : '#f8fafc';
      ctx.font = '800 12px "Be Vietnam Pro", Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(hero.pveTier, avX + avSize - 15, avY + avSize - 7);
      ctx.textAlign = 'left';

      // Hero Text
      const textX = avX + avSize + 16;
      ctx.fillStyle = '#f8fafc';
      ctx.font = '700 19px "Be Vietnam Pro", Inter, sans-serif';
      ctx.fillText(hero.name.slice(0, 20), textX, y + 46);

      ctx.fillStyle = primaryColor;
      ctx.font = '600 13px "Be Vietnam Pro", Inter, sans-serif';
      ctx.fillText(`${hero.rarity} • ${hero.factions.join(' / ')}`, textX, y + 70);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '500 13px "Be Vietnam Pro", Inter, sans-serif';
      ctx.fillText(`${hero.heroClass} • ${hero.investment}`, textX, y + 94);
    });
  });

  // Bottom Analysis Strip (Resonances + Roles)
  const slotArray = [
    options.slots.backTop,
    options.slots.backBot,
    options.slots.midTop,
    options.slots.midBot,
    options.slots.front,
  ];
  const analysis = analyzeTeam(slotArray);

  roundRect(ctx, 44, 482, width - 88, 152, 16);
  ctx.fillStyle = '#0d1424';
  ctx.fill();
  ctx.strokeStyle = '#202c44';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = '#f5b82e';
  ctx.font = '700 14px "Be Vietnam Pro", Inter, sans-serif';
  ctx.fillText(
    options.lang === 'vi' ? 'CỘNG HƯỞNG & PHÂN TÍCH VAI TRÒ ĐỘI HÌNH' : 'ACTIVE RESONANCES & TACTICAL ROLES',
    68,
    514
  );

  // Resonance chips
  let rx = 68;
  analysis.resonances
    .filter((r) => r.active)
    .slice(0, 4)
    .forEach((r) => {
      const text = `${r.label[options.lang]}: ${r.detail[options.lang]}`;
      ctx.font = '600 13px "Be Vietnam Pro", Inter, sans-serif';
      const tw = Math.min(320, ctx.measureText(text).width + 24);
      if (rx + tw < width - 68) {
        roundRect(ctx, rx, 530, tw, 32, 8);
        ctx.fillStyle = 'rgba(245, 184, 46, 0.16)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(245, 184, 46, 0.48)';
        ctx.stroke();
        ctx.fillStyle = '#fde68a';
        ctx.fillText(text, rx + 12, 551);
        rx += tw + 12;
      }
    });

  // Role checklist
  let roleX = 68;
  analysis.roles.forEach((role) => {
    const label = `${role.ok ? '✓' : '✕'} ${role.label[options.lang]}`;
    ctx.font = '600 13px "Be Vietnam Pro", Inter, sans-serif';
    ctx.fillStyle = role.ok ? '#4ade80' : '#64748b';
    ctx.fillText(label, roleX, 602);
    roleX += Math.max(170, ctx.measureText(label).width + 24);
  });

  // Footer watermark
  ctx.fillStyle = '#64748b';
  ctx.font = '500 12px "Be Vietnam Pro", Inter, sans-serif';
  ctx.fillText('Generated locally by MLA Codex VN • mlacodex-vn', 44, 660);

  const link = document.createElement('a');
  const slug = options.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'team';
  link.download = `mla-codex-${slug}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
