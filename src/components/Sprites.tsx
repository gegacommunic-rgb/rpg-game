import React from 'react';

export function SpriteDefs() {
  return (
    <svg width="0" height="0" className="absolute pointer-events-none">
      <defs>
        <linearGradient id="silver" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
        <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        <linearGradient id="red" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fca5a5" />
          <stop offset="100%" stopColor="#991b1b" />
        </linearGradient>
        <linearGradient id="dark" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>

        <pattern id="floor-Forest" width="160" height="160" patternUnits="userSpaceOnUse">
          <rect width="160" height="160" fill="#2d3824" />
          <path d="M 0,40 Q 40,20 80,40 T 160,40 M 0,120 Q 40,100 80,120 T 160,120" fill="none" stroke="#25301d" strokeWidth="8" strokeLinecap="round" />
          <circle cx="20" cy="60" r="4" fill="#1b2414" />
          <circle cx="120" cy="80" r="3" fill="#1b2414" />
          <path d="M 50,50 L 55,45 L 60,50 Z" fill="#3a472d" />
        </pattern>
        <pattern id="floor-Desert" width="160" height="160" patternUnits="userSpaceOnUse">
          <rect width="160" height="160" fill="#3b3121" />
          <path d="M 20,40 Q 60,30 100,50 M 80,120 Q 120,110 160,130" fill="none" stroke="#4a3e2a" strokeWidth="6" strokeLinecap="round" opacity="0.6"/>
          <circle cx="40" cy="80" r="2" fill="#5c4d34" />
        </pattern>
        <pattern id="floor-DarkForest" width="160" height="160" patternUnits="userSpaceOnUse">
          <rect width="160" height="160" fill="#161321" />
          <path d="M 10,60 Q 50,40 90,70 M 60,140 Q 100,120 140,150" fill="none" stroke="#221d33" strokeWidth="5" strokeLinecap="round" />
          <path d="M 120,40 Q 130,50 140,40" stroke="#100e17" strokeWidth="3" fill="none" />
        </pattern>
        <pattern id="floor-Mines" width="160" height="160" patternUnits="userSpaceOnUse">
          <rect width="160" height="160" fill="#201e1c" />
          <path d="M 10,10 L 40,20 L 20,50 Z M 100,100 L 140,90 L 130,130 Z" fill="#292623" />
          <circle cx="60" cy="120" r="4" fill="#141312" />
        </pattern>
        <pattern id="floor-RedSands" width="160" height="160" patternUnits="userSpaceOnUse">
          <rect width="160" height="160" fill="#361a1a" />
          <path d="M 30,30 Q 70,10 110,40 M 80,120 Q 120,100 160,130" fill="none" stroke="#4a2424" strokeWidth="6" strokeLinecap="round" />
          <path d="M 80,80 L 100,90 L 90,110 Z" fill="#422020" />
        </pattern>
        <pattern id="floor-City" width="160" height="160" patternUnits="userSpaceOnUse">
          <rect width="160" height="160" fill="#404040" />
          <path d="M 0,40 L 160,40 M 0,80 L 160,80 M 0,120 L 160,120 M 40,0 L 40,160 M 80,0 L 80,160 M 120,0 L 120,160" stroke="#333333" strokeWidth="2" />
          <rect x="10" y="10" width="20" height="20" fill="#4a4a4a" />
          <rect x="50" y="50" width="20" height="20" fill="#4a4a4a" />
          <rect x="90" y="90" width="20" height="20" fill="#4a4a4a" />
          <rect x="130" y="130" width="20" height="20" fill="#4a4a4a" />
        </pattern>
      </defs>
    </svg>
  );
}

interface SpriteProps {
  style?: React.CSSProperties;
  className?: string;
  key?: React.Key;
}

export function KnightSprite({ style, className }: SpriteProps) {
  return (
    <svg viewBox="0 0 100 120" style={style} className={`overflow-visible ${className || ''}`}>
      <ellipse cx="50" cy="110" rx="30" ry="10" fill="rgba(0,0,0,0.5)" />
      <path d="M 35,60 L 20,110 Q 50,120 80,110 L 65,60 Z" fill="#7f1d1d" />
      <rect x="35" y="45" width="30" height="40" rx="5" fill="url(#silver)" />
      <rect x="35" y="75" width="30" height="8" fill="#451a03" />
      <rect x="45" y="73" width="10" height="12" fill="url(#gold)" rx="2" />
      <circle cx="35" cy="50" r="15" fill="url(#silver)" />
      <circle cx="65" cy="50" r="15" fill="url(#silver)" />
      <path d="M 38,20 C 38,0 62,0 62,20 L 62,50 L 38,50 Z" fill="#1e293b" />
      <path d="M 42,32 L 58,32 L 56,42 L 44,42 Z" fill="#fef08a" />
      <rect x="48" y="25" width="4" height="20" fill="#1e293b" />
      <g transform="rotate(15 75 40)">
        <rect x="80" y="10" width="8" height="60" rx="2" fill="url(#silver)" />
        <rect x="70" y="70" width="28" height="8" fill="url(#gold)" rx="2" />
        <rect x="81" y="78" width="6" height="20" fill="#451a03" />
        <circle cx="84" cy="98" r="6" fill="url(#gold)" />
      </g>
      <path d="M 6,50 L 44,50 l 0,25 C 44,95 25,105 25,105 C 25,105 6,95 6,75 Z" fill="url(#silver)" />
      <path d="M 12,56 L 38,56 L 38,75 C 38,88 25,95 25,95 C 25,95 12,88 12,75 Z" fill="#1e293b" />
      <path d="M 22,56 L 28,56 L 28,90 L 22,90 Z" fill="#7f1d1d" />
      <path d="M 12,68 L 38,68 L 38,74 L 12,74 Z" fill="#7f1d1d" />
    </svg>
  );
}

export function MerchantSprite({ style, className }: SpriteProps) {
  return (
    <svg viewBox="0 0 100 120" style={style} className={`overflow-visible ${className || ''}`}>
      <ellipse cx="50" cy="110" rx="35" ry="12" fill="rgba(0,0,0,0.5)" />
      <path d="M 15,30 L 85,30 L 95,95 C 95,110 5,110 5,95 Z" fill="#78350f" />
      <rect x="15" y="25" width="70" height="20" rx="10" fill="#451a03" />
      <rect x="25" y="20" width="50" height="30" rx="5" fill="#fcd34d" />
      <path d="M 40,40 L 30,110 L 70,110 L 60,40 Z" fill="#1e3a8a" />
      <path d="M 45,20 C 45,5 55,5 55,20 L 55,40 L 45,40 Z" fill="#1e40af" />
      <circle cx="35" cy="80" r="12" fill="#ca8a04" />
      <circle cx="35" cy="80" r="8" fill="#fef08a" />
      <rect x="20" y="30" width="10" height="70" fill="#451a03" transform="rotate(-15 20 30)" />
    </svg>
  );
}

export function BeastSprite({ style, className, color }: SpriteProps & { color: string }) {
  return (
    <svg viewBox="0 0 100 100" style={style} className={`overflow-visible ${className || ''}`}>
      <ellipse cx="50" cy="85" rx="35" ry="10" fill="rgba(0,0,0,0.5)" />
      <path d="M 20,40 C 20,10 80,10 80,40 C 90,60 90,80 75,80 L 25,80 C 10,80 10,60 20,40 Z" fill={color} />
      <ellipse cx="40" cy="45" rx="5" ry="8" fill="#f87171" />
      <ellipse cx="60" cy="45" rx="5" ry="8" fill="#f87171" />
      <path d="M 35,65 Q 50,75 65,65 L 50,60 Z" fill="#000" />
      <path d="M 45,65 L 48,72 L 52,72 L 55,65 Z" fill="#fff" />
    </svg>
  );
}

export function ElementalSprite({ style, className, color }: SpriteProps & { color: string }) {
  return (
    <svg viewBox="0 0 100 100" style={style} className={`overflow-visible ${className || ''}`}>
      <ellipse cx="50" cy="90" rx="30" ry="8" fill="rgba(0,0,0,0.4)" />
      <path d="M 50,15 L 80,45 L 50,75 L 20,45 Z" fill={color} className="animate-pulse" />
      <path d="M 50,10 L 90,45 L 50,80 L 10,45 Z" fill="none" stroke={color} strokeWidth="2" />
      <circle cx="35" cy="25" r="8" fill={color} opacity="0.6" />
      <circle cx="75" cy="70" r="12" fill={color} opacity="0.6" />
      <circle cx="20" cy="65" r="5" fill={color} opacity="0.8" />
    </svg>
  );
}

export function CultistSprite({ style, className, color }: SpriteProps & { color: string }) {
  return (
    <svg viewBox="0 0 100 100" style={style} className={`overflow-visible ${className || ''}`}>
      <ellipse cx="50" cy="85" rx="20" ry="8" fill="rgba(0,0,0,0.5)" />
      <path d="M 40,40 L 30,85 L 70,85 L 60,40 Z" fill={color} />
      <path d="M 38,20 C 38,-5 62,-5 62,20 C 62,40 38,40 38,20 Z" fill={color} />
      <circle cx="50" cy="28" r="10" fill="#000" />
      <circle cx="46" cy="26" r="2" fill="#ef4444" />
      <circle cx="54" cy="26" r="2" fill="#ef4444" />
      <rect x="70" y="30" width="4" height="60" fill="#451a03" />
      <path d="M 64,25 L 80,25 L 75,10 Z" fill="url(#silver)" />
    </svg>
  );
}

export const EnemyNode = React.memo(function EnemyNode({ name, isBoss, color, style, className }: { name: string, isBoss?: boolean, color: string } & SpriteProps) {
  const n = name.toLowerCase();
  
  let Sprite = CultistSprite;
  if (n.includes('волк') || n.includes('оборотен') || n.includes('скорпион') || n.includes('червь') || n.includes('дракон')) Sprite = BeastSprite;
  if (n.includes('дух') || n.includes('элементаль') || n.includes('голем') || n.includes('энт') || n.includes('горгулья')) Sprite = ElementalSprite;

  return (
    <div style={style} className={`absolute flex flex-col items-center justify-end z-30 transition-all duration-300 ${isBoss ? 'scale-150 drop-shadow-[0_0_20px_rgba(255,0,0,0.5)]' : 'drop-shadow-lg'} ${className || ''}`}>
      <Sprite color={color} className="w-full h-full" />
      <div className={`absolute -top-6 flex flex-col items-center pointer-events-none ${isBoss ? 'scale-75' : ''}`}>
        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded shadow-lg bg-[#1a1812]/90 border whitespace-nowrap mb-1 ${isBoss ? 'text-red-400 border-red-900' : 'text-[#f5e1b8] border-[#4a3f28]'}`}>
          {name}
        </span>
      </div>
    </div>
  );
});

export const DecorSprite = React.memo(function DecorSprite({ type, style, className }: { type?: string } & SpriteProps) {
  if (type === 'tent') {
    return (
      <svg viewBox="0 0 100 120" style={style} className={`overflow-visible ${className || ''}`}>
         <ellipse cx="50" cy="100" rx="45" ry="15" fill="rgba(0,0,0,0.6)" />
         <path d="M 50,20 L 10,100 L 90,100 Z" fill="#78716c" stroke="#44403c" strokeWidth="3" strokeLinejoin="round" />
         <path d="M 50,20 L 40,100 M 50,20 L 60,100" stroke="#44403c" strokeWidth="2" />
         <path d="M 50,50 L 30,100 L 70,100 Z" fill="#1c1917" />
      </svg>
    )
  }
  if (type === 'campfire') {
     return (
      <svg viewBox="0 0 100 120" style={style} className={`overflow-visible ${className || ''}`}>
         <ellipse cx="50" cy="100" rx="20" ry="8" fill="rgba(0,0,0,0.8)" />
         <ellipse cx="50" cy="100" rx="30" ry="12" fill="rgba(249,115,22,0.1)" className="animate-fire" />
         {/* logs */}
         <path d="M 35,95 L 65,105 M 35,105 L 65,95" stroke="#451a03" strokeWidth="6" strokeLinecap="round" />
         <path d="M 40,100 Q 50,60 60,100" fill="#f97316" className="animate-fire" opacity="0.8" />
         <path d="M 45,100 Q 50,70 55,100" fill="#fef08a" className="animate-fire" style={{animationDelay: '0.1s'}} />
      </svg>
     )
  }
  if (type === 'barrel') {
      return (
      <svg viewBox="0 0 100 120" style={style} className={`overflow-visible ${className || ''}`}>
         <ellipse cx="50" cy="105" rx="18" ry="6" fill="rgba(0,0,0,0.6)" />
         <path d="M 32,60 C 32,80 32,100 32,100 C 50,110 68,100 68,100 C 68,100 68,80 68,60 C 68,40 50,30 32,60 Z" fill="#78350f" stroke="#451a03" strokeWidth="2" />
         <path d="M 32,60 Q 50,55 68,60" fill="none" stroke="#eab308" strokeWidth="3" />
         <path d="M 32,85 Q 50,90 68,85" fill="none" stroke="#eab308" strokeWidth="3" />
         <path d="M 45,55 L 45,105 M 55,55 L 55,105" stroke="#451a03" strokeWidth="2" />
      </svg>
      )
  }
  if (type === 'ruins') {
      return (
      <svg viewBox="0 0 100 120" style={style} className={`overflow-visible ${className || ''}`}>
         <ellipse cx="50" cy="100" rx="35" ry="12" fill="rgba(0,0,0,0.5)" />
         <path d="M 20,100 L 20,40 L 40,40 L 40,60 L 60,60 L 60,30 L 80,30 L 80,100 Z" fill="#57534e" stroke="#292524" strokeWidth="3" />
         <path d="M 20,50 L 80,50 M 20,70 L 80,70 M 20,90 L 80,90" stroke="#292524" strokeWidth="2" />
         <path d="M 30,40 L 30,100 M 50,60 L 50,100 M 70,30 L 70,100 M 40,50 L 40,70" stroke="#292524" strokeWidth="2" />
         {/* moss */}
         <g className="animate-sway">
            <path d="M 25,40 Q 30,50 35,40 Z M 65,30 Q 70,45 75,30 Z" fill="#4d7c0f" />
         </g>
      </svg>
      )
  }
  if (type === 'house') {
      return (
      <svg viewBox="0 0 100 120" style={style} className={`overflow-visible ${className || ''}`}>
         <ellipse cx="50" cy="110" rx="40" ry="10" fill="rgba(0,0,0,0.6)" />
         <rect x="20" y="50" width="60" height="60" fill="#e5e5e5" stroke="#a3a3a3" strokeWidth="3" />
         <polygon points="10,50 50,20 90,50" fill="#991b1b" stroke="#7f1d1d" strokeWidth="3" strokeLinejoin="round" />
         <rect x="40" y="80" width="20" height="30" fill="#5c3a21" stroke="#3e2723" strokeWidth="2" />
         <rect x="30" y="60" width="15" height="15" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
         <rect x="55" y="60" width="15" height="15" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
      </svg>
      )
  }
  if (type === 'fountain') {
      return (
      <svg viewBox="0 0 100 120" style={style} className={`overflow-visible ${className || ''}`}>
         <ellipse cx="50" cy="100" rx="35" ry="12" fill="rgba(0,0,0,0.6)" />
         <ellipse cx="50" cy="95" rx="30" ry="10" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="3" />
         <ellipse cx="50" cy="93" rx="26" ry="8" fill="#3b82f6" opacity="0.8" />
         <rect x="45" y="50" width="10" height="45" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="2" />
         <polygon points="40,50 60,50 50,40" fill="#94a3b8" />
         <path d="M 50,40 Q 30,60 40,90" fill="none" stroke="#60a5fa" strokeWidth="3" opacity="0.8" className="animate-pulse" />
         <path d="M 50,40 Q 70,60 60,90" fill="none" stroke="#60a5fa" strokeWidth="3" opacity="0.8" className="animate-pulse" />
      </svg>
      )
  }
  if (type === 'statue') {
      return (
      <svg viewBox="0 0 100 120" style={style} className={`overflow-visible ${className || ''}`}>
         <ellipse cx="50" cy="105" rx="20" ry="8" fill="rgba(0,0,0,0.6)" />
         <rect x="35" y="90" width="30" height="15" fill="#94a3b8" stroke="#64748b" strokeWidth="2" />
         <path d="M 40,90 L 45,30 L 55,30 L 60,90 Z" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
         <circle cx="50" cy="20" r="10" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
         <path d="M 55,40 L 75,20" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />
         <path d="M 75,10 L 75,50" stroke="#cbd5e1" strokeWidth="4" />
      </svg>
      )
  }
  // Tree fallback
  return (
    <svg viewBox="0 0 100 120" style={style} className={`overflow-visible ${className || ''}`}>
      <ellipse cx="50" cy="100" rx="20" ry="6" fill="rgba(0,0,0,0.4)" />
      <g className="animate-sway">
        <rect x="44" y="70" width="12" height="35" fill="#451a03" />
        <circle cx="50" cy="40" r="30" fill="#14532d" />
        <circle cx="35" cy="55" r="20" fill="#166534" />
        <circle cx="65" cy="55" r="20" fill="#166534" />
        <circle cx="50" cy="25" r="20" fill="#15803d" />
      </g>
    </svg>
  );
});

export const WallSprite = React.memo(function WallSprite({ biome, style, className }: { biome: string } & SpriteProps) {
  if (biome === 'Forest') return (
    <svg viewBox="0 0 100 120" style={style} className={`overflow-visible ${className || ''}`}>
      <ellipse cx="50" cy="100" rx="30" ry="10" fill="rgba(0,0,0,0.4)" />
      <g className="animate-sway">
        <rect x="42" y="80" width="16" height="30" fill="#451a03" />
        <path d="M 50,10 L 90,60 L 65,60 L 95,95 L 5,95 L 35,60 L 10,60 Z" fill="#14532d" stroke="#064e3b" strokeWidth="2" strokeLinejoin="round" />
      </g>
    </svg>
  );

  if (biome === 'DarkForest') return (
    <svg viewBox="0 0 100 120" style={style} className={`overflow-visible ${className || ''}`}>
      <ellipse cx="50" cy="100" rx="25" ry="8" fill="rgba(0,0,0,0.6)" />
      <g className="animate-sway">
        <path d="M 45,100 C 45,50 30,30 20,10 C 40,30 50,50 55,100 Z" fill="#1e293b" />
        <path d="M 55,100 C 55,60 70,40 85,20 C 65,40 45,60 45,100 Z" fill="#334155" />
        <path d="M 35,60 C 20,50 10,60 5,40" fill="none" stroke="#1e293b" strokeWidth="6" strokeLinecap="round" />
        <path d="M 65,70 C 80,60 90,70 95,50" fill="none" stroke="#334155" strokeWidth="5" strokeLinecap="round" />
      </g>
    </svg>
  );

  if (biome === 'Desert') return (
    <svg viewBox="0 0 100 120" style={style} className={`overflow-visible ${className || ''}`}>
      <ellipse cx="50" cy="100" rx="25" ry="8" fill="rgba(0,0,0,0.3)" />
      <g className="animate-sway">
        <rect x="40" y="40" width="20" height="60" rx="10" fill="#166534" />
        <rect x="20" y="60" width="30" height="15" rx="7" fill="#166534" />
        <rect x="20" y="45" width="15" height="30" rx="7" fill="#166534" />
        <rect x="50" y="70" width="35" height="15" rx="7" fill="#15803d" />
        <rect x="70" y="35" width="15" height="45" rx="7" fill="#15803d" />
        <path d="M 45,50 L 50,50 M 45,70 L 50,70 M 25,65 L 30,65 M 75,55 L 80,55" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );

  if (biome === 'Mines') return (
    <svg viewBox="0 0 100 120" style={style} className={`overflow-visible ${className || ''}`}>
      <ellipse cx="50" cy="100" rx="35" ry="12" fill="rgba(0,0,0,0.7)" />
      <path d="M 20,100 L 10,70 L 40,30 L 70,40 L 90,80 L 80,100 Z" fill="#334155" stroke="#1e293b" strokeWidth="4" strokeLinejoin="round" />
      <path d="M 40,30 L 50,60 L 70,40 Z" fill="#475569" />
      <path d="M 25,75 L 45,55 L 55,85 L 35,95 Z" fill="#1e293b" />
      <circle cx="35" cy="55" r="4" fill="#60a5fa" />
      <circle cx="65" cy="75" r="3" fill="#60a5fa" />
    </svg>
  );

  if (biome === 'City') return (
    <svg viewBox="0 0 100 120" style={style} className={`overflow-visible ${className || ''}`}>
      <ellipse cx="50" cy="100" rx="35" ry="12" fill="rgba(0,0,0,0.5)" />
      <rect x="25" y="20" width="50" height="80" fill="#a3a3a3" stroke="#525252" strokeWidth="2" />
      <polygon points="15,20 50,0 85,20" fill="#451a03" stroke="#2a0f02" strokeWidth="2" />
      <rect x="35" y="40" width="10" height="15" fill="#171717" />
      <rect x="55" y="40" width="10" height="15" fill="#fef08a" opacity="0.6" />
      <rect x="35" y="70" width="10" height="15" fill="#171717" />
      <rect x="55" y="70" width="10" height="15" fill="#fef08a" opacity="0.6" />
    </svg>
  );

  // Red Sands
  return (
    <svg viewBox="0 0 100 120" style={style} className={`overflow-visible ${className || ''}`}>
      <ellipse cx="50" cy="100" rx="40" ry="12" fill="rgba(0,0,0,0.7)" />
      <path d="M 15,100 L 30,40 L 50,20 L 70,50 L 85,100 Z" fill="#451a03" stroke="#2a0f02" strokeWidth="4" strokeLinejoin="round" />
      <path d="M 50,20 L 45,60 L 70,50 Z" fill="#78350f" />
      <path d="M 45,60 L 55,100 L 35,100 Z" fill="#f97316" className="animate-pulse" opacity="0.8" />
      <path d="M 30,40 L 40,70 L 25,90 Z" fill="#2a0f02" />
    </svg>
  );
});
