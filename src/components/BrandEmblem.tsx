import React, { useId } from 'react';

interface BrandEmblemProps {
  className?: string;
  showCrestCard?: boolean;
}

export const BrandEmblem: React.FC<BrandEmblemProps> = ({
  className = 'w-10 h-10',
  showCrestCard = false,
}) => {
  const uid = useId().replace(/:/g, '');

  const svgMark = (
    <svg
      viewBox="0 0 240 198"
      className={showCrestCard ? 'w-24 h-20' : 'w-full h-full'}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`sahasrara-${uid}`} cx="50%" cy="22%" r="25%">
          <stop offset="0%" stopColor="#fbd0ff" />
          <stop offset="55%" stopColor="#df4dff" stopOpacity="0.94" />
          <stop offset="100%" stopColor="#b016e0" stopOpacity="0.6" />
        </radialGradient>
        <linearGradient id={`goldArch-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#b9861d" />
          <stop offset="50%" stopColor="#edc254" />
          <stop offset="100%" stopColor="#a87614" />
        </linearGradient>
        <linearGradient id={`yogiGold-${uid}`} x1="50%" y1="15%" x2="50%" y2="90%">
          <stop offset="0%" stopColor="#e2b444" />
          <stop offset="100%" stopColor="#b8841c" />
        </linearGradient>
        <linearGradient id={`petalDark-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#cf165c" />
          <stop offset="100%" stopColor="#890937" />
        </linearGradient>
        <linearGradient id={`petalBright-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#ff2879" />
          <stop offset="100%" stopColor="#d40e56" />
        </linearGradient>
      </defs>

      {/* Golden Arch */}
      <path
        d="M 45 90 A 75 78 0 0 1 195 90"
        stroke={`url(#goldArch-${uid})`}
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />

      {/* Sahasrara Violet-Pink Crown Aura */}
      <circle cx="120" cy="48" r="21" fill={`url(#sahasrara-${uid})`} />

      {/* Back Lotus Petals Left */}
      <path
        d="M 118 152 C 74 148, 22 135, 10 105 C 44 102, 86 118, 118 152 Z"
        fill={`url(#petalDark-${uid})`}
      />
      <path
        d="M 118 148 C 72 132, 42 98, 42 68 C 76 78, 102 108, 118 148 Z"
        fill={`url(#petalDark-${uid})`}
      />
      <path
        d="M 119 144 C 86 116, 72 78, 80 54 C 102 74, 112 106, 119 144 Z"
        fill={`url(#petalDark-${uid})`}
      />

      {/* Back Lotus Petals Right */}
      <path
        d="M 122 152 C 166 148, 218 135, 230 105 C 196 102, 154 118, 122 152 Z"
        fill={`url(#petalBright-${uid})`}
      />
      <path
        d="M 122 148 C 168 132, 198 98, 198 68 C 164 78, 138 108, 122 148 Z"
        fill={`url(#petalBright-${uid})`}
      />
      <path
        d="M 121 144 C 154 116, 168 78, 160 54 C 138 74, 128 106, 121 144 Z"
        fill={`url(#petalBright-${uid})`}
      />

      {/* Green Base Lotus Leaves */}
      <path
        d="M 120 185 C 74 185, 36 168, 22 142 C 52 154, 86 166, 120 170 Z"
        fill="#4f7c22"
      />
      <path
        d="M 120 185 C 166 185, 204 168, 218 142 C 188 154, 154 166, 120 170 Z"
        fill="#7cb838"
      />

      {/* Seated Golden Yogi Silhouette */}
      <path
        d="M 120 40
           C 129 40, 135 48, 134 57
           C 135 58, 136 62, 133 65
           C 132 70, 127 74, 126 77
           C 128 80, 144 84, 150 93
           C 156 103, 163 125, 174 147
           C 182 152, 189 158, 191 163
           C 185 164, 180 162, 176 161
           C 172 167, 166 170, 161 167
           C 163 158, 162 152, 158 148
           C 152 135, 146 118, 144 109
           C 143 122, 142 138, 146 150
           C 155 153, 168 159, 172 167
           C 175 174, 166 180, 152 180
           C 138 180, 127 177, 120 177
           C 113 177, 102 180, 88 180
           C 74 180, 65 174, 68 167
           C 72 159, 85 153, 94 150
           C 98 138, 97 122, 96 109
           C 94 118, 88 135, 82 148
           C 78 152, 77 158, 79 167
           C 74 170, 68 167, 64 161
           C 60 162, 55 164, 49 163
           C 51 158, 58 152, 66 147
           C 77 125, 84 103, 90 93
           C 96 84, 112 80, 114 77
           C 113 74, 108 70, 107 65
           C 104 62, 105 58, 106 57
           C 105 48, 111 40, 120 40 Z"
        fill={`url(#yogiGold-${uid})`}
        stroke="#2c1d05"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M 96 109 C 98 128, 99 144, 104 154"
        stroke="#2c1d05"
        strokeWidth="1.15"
        fill="none"
      />
      <path
        d="M 144 109 C 142 128, 141 144, 136 154"
        stroke="#2c1d05"
        strokeWidth="1.15"
        fill="none"
      />
      <path
        d="M 88 166 C 102 158, 112 162, 120 168 C 128 162, 138 158, 152 166"
        stroke="#2c1d05"
        strokeWidth="1.15"
        fill="none"
      />

      {/* Seven Chakras along central spine */}
      <ellipse cx="120" cy="54" rx="8.5" ry="5.5" fill="#5212eb" />
      <circle cx="120" cy="86" r="8.5" fill="#35b3ff" />
      <polygon
        points="120,97 123,103 129,101 127,107 132,110 126,113 128,119 122,117 120,123 118,117 112,119 114,113 108,110 113,107 111,101 117,103"
        fill="#32d645"
      />
      <circle cx="120" cy="131" r="8.5" fill="#fff038" />
      <polygon
        points="120,141 123,146 129,146 125,151 129,156 123,156 120,161 117,156 111,156 115,151 111,146 117,146"
        fill="#ff7b17"
      />
      <path
        d="M 111 164 Q 120 167 129 164 Q 126 173 129 182 Q 120 179 111 182 Q 114 173 111 164 Z"
        fill="#a60808"
      />
    </svg>
  );

  if (showCrestCard) {
    return (
      <div
        className={`inline-flex flex-col items-center px-6 py-4 rounded-2xl bg-gradient-to-b from-surface-container-high to-surface-container-lowest border border-primary/35 shadow-lg ${className}`}
      >
        <div className="w-28 h-24 drop-shadow-[0_4px_14px_rgba(255,183,125,0.28)]">
          {svgMark}
        </div>
        <span className="font-serif text-xl font-bold text-primary leading-none mt-1.5 tracking-tight">
          AtmaSaadhaan
        </span>
        <span className="text-[9px] font-bold tracking-[0.2em] text-secondary uppercase mt-1">
          FROM BLOCKAGES TO BLISS
        </span>
      </div>
    );
  }

  return (
    <div
      className={`flex items-center justify-center shrink-0 drop-shadow-[0_2px_8px_rgba(255,183,125,0.22)] ${className}`}
      aria-hidden="true"
    >
      {svgMark}
    </div>
  );
};
