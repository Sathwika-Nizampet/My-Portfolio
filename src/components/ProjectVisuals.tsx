import { motion } from 'framer-motion';

interface ProjectVisualProps {
  theme: 'telemetry' | 'vision' | 'finance';
}

export function ProjectVisual({ theme }: ProjectVisualProps) {
  if (theme === 'vision') {
    return (
      <div className="relative h-full min-h-[290px] w-full overflow-hidden rounded-[1.75rem] border border-[#C5B69E]/45 bg-gradient-to-br from-[#FFFDF8] via-[#E8EEF0]/85 to-[#F8F3E9] p-6">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#8299A5]">
          <span>CV // REAL-TIME INFERENCE</span>
          <span className="flex items-center gap-1.5 text-[#B59A6C]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#B59A6C]" />
            WEBCAM PIPELINE
          </span>
        </div>

        <div className="relative my-4 flex items-center justify-center">
          <svg
            viewBox="0 0 320 200"
            className="h-44 w-full max-w-[320px]"
            aria-label="Computer vision facial landmark detection illustration"
          >
            <rect
              x="20"
              y="14"
              width="280"
              height="172"
              rx="18"
              fill="#FFFDF8"
              fillOpacity="0.65"
              stroke="#C5B69E"
              strokeOpacity="0.55"
              strokeDasharray="4 4"
            />
            <path d="M56 36 H40 V52" stroke="#B59A6C" strokeWidth="2" fill="none" />
            <path d="M264 36 H280 V52" stroke="#B59A6C" strokeWidth="2" fill="none" />
            <path d="M56 164 H40 V148" stroke="#B59A6C" strokeWidth="2" fill="none" />
            <path d="M264 164 H280 V148" stroke="#B59A6C" strokeWidth="2" fill="none" />

            <motion.rect
              x="72"
              y="44"
              width="78"
              height="96"
              rx="12"
              fill="#E8EEF0"
              fillOpacity="0.45"
              stroke="#8299A5"
              strokeWidth="1.5"
              animate={{ opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 3.2, repeat: Infinity }}
            />
            <motion.rect
              x="170"
              y="52"
              width="76"
              height="90"
              rx="12"
              fill="#F8F3E9"
              fillOpacity="0.55"
              stroke="#B59A6C"
              strokeWidth="1.5"
              animate={{ opacity: [1, 0.65, 1] }}
              transition={{ duration: 3.2, repeat: Infinity }}
            />

            <g stroke="#514B42" strokeOpacity="0.45" strokeWidth="1" fill="#B59A6C">
              <line x1="94" y1="80" x2="128" y2="80" />
              <line x1="94" y1="80" x2="111" y2="100" />
              <line x1="128" y1="80" x2="111" y2="100" />
              <line x1="97" y1="115" x2="125" y2="115" />
              <circle cx="94" cy="80" r="3" />
              <circle cx="128" cy="80" r="3" />
              <circle cx="111" cy="100" r="3" />
              <circle cx="97" cy="115" r="2.5" />
              <circle cx="125" cy="115" r="2.5" />
            </g>

            <g stroke="#8299A5" strokeOpacity="0.55" strokeWidth="1" fill="#8299A5">
              <line x1="192" y1="84" x2="224" y2="84" />
              <line x1="192" y1="84" x2="208" y2="103" />
              <line x1="224" y1="84" x2="208" y2="103" />
              <line x1="196" y1="117" x2="220" y2="117" />
              <circle cx="192" cy="84" r="3" />
              <circle cx="224" cy="84" r="3" />
              <circle cx="208" cy="103" r="3" />
              <circle cx="196" cy="117" r="2.5" />
              <circle cx="220" cy="117" r="2.5" />
            </g>

            <motion.line
              x1="44"
              x2="276"
              stroke="#B59A6C"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              animate={{ y1: [38, 160, 38], y2: [38, 160, 38] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>
        </div>

        <div className="grid grid-cols-3 gap-2 border-t border-[#C5B69E]/35 pt-3">
          <div className="rounded-xl bg-[#FFFDF8]/80 px-2.5 py-2">
            <p className="font-mono text-[9px] uppercase text-[#8299A5]">Detection</p>
            <p className="text-xs font-medium text-[#514B42]">Multi-Face</p>
          </div>
          <div className="rounded-xl bg-[#FFFDF8]/80 px-2.5 py-2">
            <p className="font-mono text-[9px] uppercase text-[#8299A5]">Engine</p>
            <p className="text-xs font-medium text-[#514B42]">TensorFlow</p>
          </div>
          <div className="rounded-xl bg-[#FFFDF8]/80 px-2.5 py-2">
            <p className="font-mono text-[9px] uppercase text-[#8299A5]">Stream</p>
            <p className="text-xs font-medium text-[#514B42]">OpenCV Live</p>
          </div>
        </div>
      </div>
    );
  }

  if (theme === 'finance') {
    return (
      <div className="relative h-full min-h-[290px] w-full overflow-hidden rounded-[1.75rem] border border-[#C5B69E]/45 bg-gradient-to-br from-[#FFFDF8] via-[#F8F3E9] to-[#E8EEF0]/80 p-6">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#8299A5]">
          <span>ML // BEHAVIORAL FINANCE</span>
          <span className="text-[#B59A6C]">STREAMLIT DASHBOARD</span>
        </div>

        <div className="my-4 grid grid-cols-12 items-center gap-3">
          <div className="col-span-5 flex flex-col items-center justify-center rounded-2xl border border-[#C5B69E]/35 bg-[#FFFDF8]/85 p-3">
            <svg viewBox="0 0 100 100" className="h-24 w-24">
              <circle
                cx="50"
                cy="50"
                r="38"
                fill="none"
                stroke="#E8EEF0"
                strokeWidth="7"
              />
              <motion.circle
                cx="50"
                cy="50"
                r="38"
                fill="none"
                stroke="#B59A6C"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray="239"
                initial={{ strokeDashoffset: 239 }}
                whileInView={{ strokeDashoffset: 56 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                transform="rotate(-90 50 50)"
              />
              <text
                x="50"
                y="49"
                textAnchor="middle"
                fontSize="13"
                fontFamily="Playfair Display, serif"
                fontWeight="600"
                fill="#514B42"
              >
                Health
              </text>
              <text
                x="50"
                y="63"
                textAnchor="middle"
                fontSize="9"
                fontFamily="DM Mono, monospace"
                fill="#8299A5"
              >
                SCORE INDEX
              </text>
            </svg>
          </div>

          <div className="col-span-7 rounded-2xl border border-[#C5B69E]/35 bg-[#FFFDF8]/85 p-3">
            <p className="font-mono text-[9px] uppercase tracking-wider text-[#8299A5]">
              Spending Pattern Curve
            </p>
            <svg viewBox="0 0 190 95" className="mt-1 h-24 w-full">
              <defs>
                <linearGradient id="financeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#B59A6C" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#B59A6C" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              <path
                d="M8 76 C 36 68, 50 38, 78 46 C 106 54, 122 22, 148 30 C 166 35, 174 18, 184 14 L 184 88 L 8 88 Z"
                fill="url(#financeGrad)"
              />
              <motion.path
                d="M8 76 C 36 68, 50 38, 78 46 C 106 54, 122 22, 148 30 C 166 35, 174 18, 184 14"
                fill="none"
                stroke="#B59A6C"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="240"
                initial={{ strokeDashoffset: 240 }}
                whileInView={{ strokeDashoffset: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
              />
              <circle cx="78" cy="46" r="3.5" fill="#514B42" />
              <circle cx="148" cy="30" r="3.5" fill="#8299A5" />
              <circle cx="184" cy="14" r="3.5" fill="#B59A6C" />
            </svg>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 border-t border-[#C5B69E]/35 pt-3">
          <div className="rounded-xl bg-[#FFFDF8]/80 px-2.5 py-2">
            <p className="font-mono text-[9px] uppercase text-[#8299A5]">Modeling</p>
            <p className="text-xs font-medium text-[#514B42]">Scikit-learn</p>
          </div>
          <div className="rounded-xl bg-[#FFFDF8]/80 px-2.5 py-2">
            <p className="font-mono text-[9px] uppercase text-[#8299A5]">Insights</p>
            <p className="text-xs font-medium text-[#514B42]">Personalized</p>
          </div>
          <div className="rounded-xl bg-[#FFFDF8]/80 px-2.5 py-2">
            <p className="font-mono text-[9px] uppercase text-[#8299A5]">Tracking</p>
            <p className="text-xs font-medium text-[#514B42]">Real-Time</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[290px] w-full overflow-hidden rounded-[1.75rem] border border-[#C5B69E]/45 bg-gradient-to-br from-[#E8EEF0]/85 via-[#FFFDF8] to-[#F8F3E9] p-6">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#8299A5]">
        <span>API // REPOSITORY TELEMETRY</span>
        <span className="text-[#B59A6C]">PYTHON → REACT</span>
      </div>

      <div className="my-4 rounded-2xl border border-[#C5B69E]/35 bg-[#FFFDF8]/85 p-4">
        <svg
          viewBox="0 0 300 130"
          className="h-32 w-full"
          aria-label="GitHub repository analytics constellation illustration"
        >
          <g stroke="#C5B69E" strokeWidth="1.5" strokeOpacity="0.7">
            <line x1="36" y1="68" x2="96" y2="38" />
            <line x1="36" y1="68" x2="96" y2="96" />
            <line x1="96" y1="38" x2="170" y2="54" />
            <line x1="96" y1="96" x2="170" y2="54" />
            <line x1="170" y1="54" x2="248" y2="32" />
            <line x1="170" y1="54" x2="256" y2="90" />
          </g>

          {[
            { cx: 36, cy: 68, r: 7, fill: '#514B42', label: 'REPO' },
            { cx: 96, cy: 38, r: 6, fill: '#B59A6C', label: 'COMMITS' },
            { cx: 96, cy: 96, r: 6, fill: '#8299A5', label: 'PRs' },
            { cx: 170, cy: 54, r: 9, fill: '#B59A6C', label: 'PYTHON API' },
            { cx: 248, cy: 32, r: 6, fill: '#514B42', label: 'REPORTS' },
            { cx: 256, cy: 90, r: 7, fill: '#8299A5', label: 'REACT UI' },
          ].map((node, i) => (
            <g key={node.label}>
              <motion.circle
                cx={node.cx}
                cy={node.cy}
                r={node.r + 5}
                fill={node.fill}
                fillOpacity="0.14"
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ duration: 2.6, delay: i * 0.25, repeat: Infinity }}
              />
              <circle cx={node.cx} cy={node.cy} r={node.r} fill={node.fill} />
              <text
                x={node.cx}
                y={node.cy + node.r + 13}
                textAnchor="middle"
                fontSize="8"
                fontFamily="DM Mono, monospace"
                fill="#514B42"
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="flex items-end justify-between gap-1.5 px-1 pt-1">
        {[38, 62, 48, 82, 54, 92, 68, 86, 52, 74, 90, 64].map((h, i) => (
          <motion.div
            key={i}
            initial={{ height: 8 }}
            whileInView={{ height: Math.round(h * 0.34) }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.04 }}
            className={`w-full rounded-t-full ${
              i % 3 === 0 ? 'bg-[#B59A6C]' : i % 2 === 0 ? 'bg-[#8299A5]/75' : 'bg-[#C5B69E]/80'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
