import React from 'react';
import { motion } from 'framer-motion';

export function WaypointLogo({ compact = false }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-wp-blue text-white shadow-sm">
        <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none">
          <path
            d="M5 23C9 15 13 11 16 11C19 11 22 17 27 9"
            stroke="#FFD66B"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="3 3"
          />
          <circle cx="6" cy="23" r="2.5" fill="#BCE6AE" />
          <path
            d="M27 5C24.5 5 22.5 7 22.5 9.4C22.5 12.6 27 16.5 27 16.5C27 16.5 31.5 12.6 31.5 9.4C31.5 7 29.5 5 27 5Z"
            fill="#F47759"
            transform="translate(-1, 0)"
          />
        </svg>
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-heading text-lg font-black tracking-tight text-wp-navy">
            WAYPOINT
          </span>
          <span className="text-[10px] font-medium tracking-wider text-wp-navy-muted uppercase">
            Adventure Planner
          </span>
        </div>
      )}
    </div>
  );
}

/**
 * Hand-drawn editorial hero scene:
 * Mountains, coastal river curve, illustrated backpacker, airplane, dotted path, and travel stamps.
 */
export function HeroAdventureIllustration() {
  return (
    <div className="relative w-full">
      <div className="relative overflow-hidden rounded-3xl border border-wp-border bg-gradient-to-b from-[#EBF4FC] via-[#FFF8EC] to-[#F7EEDB] p-4 sm:p-6 shadow-journal">
        {/* Top floating stamp */}
        <motion.div
          initial={{ opacity: 0, rotate: -10, y: -8 }}
          animate={{ opacity: 1, rotate: -6, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="absolute right-5 top-5 z-10 hidden sm:flex flex-col items-center rounded-xl border-2 border-dashed border-wp-coral/70 bg-white/90 px-3 py-1.5 backdrop-blur-sm shadow-sm"
        >
          <span className="text-[10px] font-bold tracking-widest text-wp-coral uppercase">
            MANALI • 2,050M
          </span>
          <span className="font-story text-base font-bold text-wp-navy leading-tight">
            10–14 Mar 2027
          </span>
        </motion.div>

        {/* Bottom left floating stamp */}
        <motion.div
          initial={{ opacity: 0, rotate: 8 }}
          animate={{ opacity: 1, rotate: 4 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="absolute left-5 bottom-5 z-10 flex items-center gap-2 rounded-2xl border border-wp-border bg-white/95 px-3.5 py-2 shadow-card"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-wp-green/60 text-xs font-extrabold text-wp-green-dark">
            92
          </span>
          <div>
            <p className="text-[11px] font-bold text-wp-navy leading-tight">Trip Health Score</p>
            <p className="text-[10px] text-wp-navy-muted">Realistic pace verified</p>
          </div>
        </motion.div>

        <svg
          viewBox="0 0 640 460"
          className="w-full h-auto"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Illustrated mountain and coastal adventure map with backpacker and airplane"
        >
          {/* Warm Sun */}
          <circle cx="495" cy="92" r="44" fill="#FFD66B" />
          <circle cx="495" cy="92" r="56" stroke="#FFD66B" strokeWidth="2" strokeDasharray="5 6" opacity="0.7" />

          {/* Soft Clouds */}
          <path
            d="M84 96C84 85 93 76 104 76C107 65 118 58 130 58C145 58 158 69 159 84C168 85 175 93 175 102C175 112 167 120 156 120H98C90 120 84 113 84 105V96Z"
            fill="#FFFFFF"
            opacity="0.9"
          />
          <path
            d="M325 68C325 60 332 54 340 54C344 46 353 41 363 41C375 41 385 50 386 62C393 63 398 69 398 76C398 84 391 90 383 90H337C330 90 325 84 325 77V68Z"
            fill="#FFFFFF"
            opacity="0.85"
          />

          {/* Distant Mountains */}
          <path
            d="M20 300L145 155L245 248L355 128L478 242L565 162L630 245V340H20V300Z"
            fill="#BFD7EC"
          />
          {/* Snow caps */}
          <path d="M145 155L176 190L154 198L142 184L121 196L145 155Z" fill="#FFFFFF" />
          <path d="M355 128L395 172L371 178L355 162L334 176L318 168L355 128Z" fill="#FFFFFF" />
          <path d="M565 162L592 195L572 200L560 188L543 197L565 162Z" fill="#FFFFFF" />

          {/* Midground Forested Hills */}
          <path
            d="M0 320C95 270 185 268 275 305C365 342 465 260 640 295V440H0V320Z"
            fill="#BCE6AE"
          />

          {/* Coastal Bay / Alpine River */}
          <path
            d="M360 335C445 322 535 335 640 315V450H275C295 405 315 352 360 335Z"
            fill="#175A96"
            opacity="0.85"
          />
          <path
            d="M390 365C450 356 510 366 575 355"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.55"
          />
          <path
            d="M445 398C495 392 545 400 605 390"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.45"
          />

          {/* Rolling Foreground Trail Hill */}
          <path
            d="M0 362C115 330 225 342 325 390C395 424 475 430 640 412V460H0V362Z"
            fill="#FFF8EC"
          />
          <path
            d="M0 362C115 330 225 342 325 390C395 424 475 430 640 412"
            stroke="#29334D"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Pine Trees */}
          {[
            [68, 328, 1],
            [92, 336, 0.85],
            [232, 316, 0.9],
            [256, 326, 0.75],
            [420, 294, 0.85],
          ].map(([x, y, s], idx) => (
            <g key={idx} transform={`translate(${x}, ${y}) scale(${s})`}>
              <rect x="-3" y="8" width="6" height="14" rx="2" fill="#29334D" />
              <polygon points="0,-24 -16,0 16,0" fill="#175A96" stroke="#29334D" strokeWidth="1.8" />
              <polygon points="0,-14 -20,12 20,12" fill="#2D6A3E" stroke="#29334D" strokeWidth="1.8" />
            </g>
          ))}

          {/* Curved Dotted Travel Path */}
          <motion.path
            d="M150 356C205 292 268 258 345 256C418 254 452 178 408 118C374 72 288 86 244 62"
            stroke="#F47759"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeDasharray="7 8"
            initial={{ pathLength: 0.2 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
          />

          {/* Waypoint Pins along path */}
          <g transform="translate(345, 256)">
            <circle cx="0" cy="0" r="8" fill="#FFD66B" stroke="#29334D" strokeWidth="2.2" />
            <circle cx="0" cy="0" r="3" fill="#29334D" />
          </g>
          <g transform="translate(414, 152)">
            <circle cx="0" cy="0" r="7" fill="#FFFFFF" stroke="#175A96" strokeWidth="2.4" />
            <circle cx="0" cy="0" r="2.5" fill="#F47759" />
          </g>

          {/* Illustrated Airplane */}
          <motion.g
            transform="translate(216, 48) rotate(-14)"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M0 14L38 6L50 11L38 17L24 30L18 30L23 18L8 19L3 24L0 23L4 16L0 14Z"
              fill="#FFFFFF"
              stroke="#29334D"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M18 12L28 2L33 2L28 11" fill="#F47759" stroke="#29334D" strokeWidth="2" strokeLinejoin="round" />
          </motion.g>

          {/* Illustrated Backpacker */}
          <g transform="translate(128, 286)">
            {/* Shadow */}
            <ellipse cx="18" cy="76" rx="22" ry="6" fill="#29334D" opacity="0.12" />
            {/* Backpack */}
            <rect
              x="-4"
              y="18"
              width="20"
              height="30"
              rx="7"
              fill="#F47759"
              stroke="#29334D"
              strokeWidth="2.2"
            />
            <rect x="0" y="13" width="12" height="7" rx="3" fill="#FFD66B" stroke="#29334D" strokeWidth="2" />
            {/* Legs */}
            <path d="M16 48L10 73" stroke="#29334D" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M24 48L32 72" stroke="#29334D" strokeWidth="4.2" strokeLinecap="round" />
            {/* Boots */}
            <ellipse cx="9" cy="74" rx="6" ry="3.2" fill="#175A96" />
            <ellipse cx="33" cy="73" rx="6" ry="3.2" fill="#175A96" />
            {/* Jacket / Torso */}
            <rect
              x="10"
              y="18"
              width="20"
              height="32"
              rx="8"
              fill="#175A96"
              stroke="#29334D"
              strokeWidth="2.2"
            />
            {/* Scarf */}
            <path d="M12 19H28" stroke="#FFD66B" strokeWidth="4.5" strokeLinecap="round" />
            {/* Head & Beanie */}
            <circle cx="21" cy="7" r="10" fill="#FCE0C8" stroke="#29334D" strokeWidth="2.2" />
            <path d="M11 5C12 -3 30 -3 31 5H11Z" fill="#F47759" stroke="#29334D" strokeWidth="2" />
            {/* Walking stick */}
            <path d="M35 28L44 74" stroke="#29334D" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M28 31L37 33" stroke="#29334D" strokeWidth="3.5" strokeLinecap="round" />
          </g>

          {/* Compass Rose Doodle bottom right */}
          <g transform="translate(566, 396)" opacity="0.85">
            <circle cx="0" cy="0" r="22" fill="#FFFFFF" stroke="#29334D" strokeWidth="1.8" strokeDasharray="3 3" />
            <polygon points="0,-16 4,0 0,4 -4,0" fill="#F47759" />
            <polygon points="0,16 4,0 0,-4 -4,0" fill="#175A96" />
            <text x="-3" y="-25" fill="#29334D" fontSize="9" fontWeight="800">N</text>
          </g>
        </svg>
      </div>
    </div>
  );
}

/**
 * Interactive Illustrated Valley Map for Trip Dashboard
 */
export function ManaliValleyMap({ activities = [], selectedZone, onSelectZone }) {
  const zones = [
    { id: 'Atal Tunnel', x: 110, y: 65, label: 'Atal Tunnel', elev: '3,070m' },
    { id: 'Lahaul Valley', x: 225, y: 52, label: 'Sissu & Lahaul', elev: '3,120m' },
    { id: 'Solang Valley', x: 155, y: 138, label: 'Solang Valley', elev: '2,560m' },
    { id: 'Gulaba Ridge', x: 280, y: 120, label: 'Gulaba Ridge', elev: '2,800m' },
    { id: 'Vashisht', x: 350, y: 188, label: 'Vashisht Springs', elev: '2,120m' },
    { id: 'Old Manali', x: 215, y: 205, label: 'Old Manali', elev: '2,050m' },
    { id: 'Dhungri Forest', x: 145, y: 235, label: 'Hidimba Forest', elev: '2,040m' },
    { id: 'Mall Road', x: 270, y: 252, label: 'Mall Road', elev: '1,950m' },
    { id: 'Naggar', x: 372, y: 268, label: 'Naggar Corridor', elev: '1,800m' },
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-wp-border bg-gradient-to-br from-[#F4F9FD] to-[#FFF8EC] p-3">
      <svg viewBox="0 0 460 305" className="w-full h-auto" fill="none">
        {/* Topographic Contours */}
        <path d="M15 80C90 35 190 45 275 88C345 124 405 90 450 65" stroke="#D8E8F5" strokeWidth="1.6" />
        <path d="M10 155C105 120 200 135 285 168C355 195 415 170 455 148" stroke="#D8E8F5" strokeWidth="1.6" />
        <path d="M15 235C110 210 215 230 305 265C370 288 425 272 455 258" stroke="#E8DFCF" strokeWidth="1.6" />

        {/* Beas River Winding Path */}
        <path
          d="M158 142C195 165 215 195 236 225C255 254 295 272 365 292"
          stroke="#89BCE6"
          strokeWidth="10"
          strokeLinecap="round"
          opacity="0.45"
        />
        <path
          d="M158 142C195 165 215 195 236 225C255 254 295 272 365 292"
          stroke="#175A96"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="4 4"
          opacity="0.7"
        />

        {/* Route Connections */}
        <path
          d="M215 205 L145 235 M215 205 L155 138 L110 65 L225 52 M155 138 L280 120 M215 205 L350 188 M215 205 L270 252 L372 268"
          stroke="#F47759"
          strokeWidth="2"
          strokeDasharray="5 5"
          opacity="0.65"
        />

        {/* Zone Pins */}
        {zones.map((z) => {
          const count = activities.filter((a) => a.zone === z.id).length;
          const isSelected = selectedZone === z.id;
          const hasActivities = count > 0;

          return (
            <g
              key={z.id}
              transform={`translate(${z.x}, ${z.y})`}
              className="cursor-pointer"
              onClick={() => onSelectZone && onSelectZone(isSelected ? null : z.id)}
            >
              {isSelected && (
                <circle cx="0" cy="0" r="18" fill="#F47759" opacity="0.2" />
              )}
              <circle
                cx="0"
                cy="0"
                r={hasActivities ? 10 : 6.5}
                fill={isSelected ? '#F47759' : hasActivities ? '#175A96' : '#FFFFFF'}
                stroke="#29334D"
                strokeWidth="2"
              />
              {hasActivities && (
                <text
                  x="0"
                  y="3.5"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="9.5"
                  fontWeight="800"
                >
                  {count}
                </text>
              )}
              <rect
                x="-44"
                y="13"
                width="88"
                height="17"
                rx="6"
                fill={isSelected ? '#29334D' : '#FFFFFF'}
                stroke="#E8DFCF"
                strokeWidth="1"
              />
              <text
                x="0"
                y="24.5"
                textAnchor="middle"
                fill={isSelected ? '#FFFFFF' : '#29334D'}
                fontSize="8.5"
                fontWeight="700"
              >
                {z.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
