import { useState, type CSSProperties, type KeyboardEvent } from "react";
import { CalendarDays, ChevronRight, Minus, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { useReduced } from "./Motion";
import "./treatments.css";

type Props = { treatments: string[][]; onBook: (name: string) => void };
const number = (i: number) => String(i + 1).padStart(2, "0");
// Label coordinates and their endpoints on the 520 × 420 anatomical drawing.
const pins = [
  [68, 245, 242, 193],
  [382, 371, 318, 330],
  [62, 111, 160, 128],
  [463, 135, 367, 144],
  [111, 359, 193, 310],
  [245, 35, 260, 88],
  [448, 272, 359, 232],
  [395, 49, 343, 90],
  [454, 205, 277, 214],
];
const enamel =
  "M260 86C205 57 143 61 141 131Q140 162 166 205Q194 221 225 194Q260 172 295 194Q326 221 354 205Q380 162 379 131C377 61 315 57 260 86Z";
const root =
  "M166 193C167 251 175 321 196 363Q213 391 220 343C235 230 250 225 260 225S285 230 300 343Q307 391 324 363C345 321 353 251 354 193Z";
const pulp =
  "M202 143 Q220 156 236 150 Q260 145 284 150 Q300 156 318 143 C293 183 326 210 314 350 Q301 198 276 199 Q260 194 244 199 Q219 198 206 350 C194 210 227 183 202 143Z";
const nerve = "M207 345 Q204 176 243 179 Q260 170 277 179 Q316 176 313 345";
const mini =
  "M0 -37C-45 -54 -52 -21 -36 13Q-30 27 -27 48Q-17 79 -10 41Q0 5 10 41Q17 79 27 48Q30 27 36 13C52 -21 45 -54 0 -37Z";
function navigate(
  e: KeyboardEvent<HTMLButtonElement>,
  i: number,
  select: (n: number) => void,
) {
  const group = e.currentTarget.closest("[data-group]");
  if (!group) return;
  const buttons = group.querySelectorAll<HTMLButtonElement>(
    "." + e.currentTarget.classList[0],
  );
  const next = (
    {
      ArrowDown: i + 1,
      ArrowUp: i - 1,
      ArrowRight: i + 1,
      ArrowLeft: i - 1,
      Home: 0,
      End: buttons.length - 1,
    } as Record<string, number>
  )[e.key];
  if (next === undefined) return;
  e.preventDefault();
  const n = (next + buttons.length) % buttons.length;
  buttons[n].focus();
  select(n);
}
function Tooth({
  active,
  select,
  treatments,
}: {
  active: number;
  select: (n: number) => void;
  treatments: string[][];
}) {
  const row = active === 2 || active === 3;
  return (
    <div
      className={`tooth-map ${row ? "tooth-map-smile" : ""}`}
      role="group"
      aria-label="Select a treatment on the tooth"
      data-group="pins"
    >
      <svg
        viewBox="0 0 520 420"
        role="img"
        aria-label={`${row ? (active === 2 ? "Front-view smile with braces" : "Front-view smile with clear aligners") : "Tooth cross-section showing enamel, pulp, roots, gum and bone"}. ${treatments[active][0]} selected.`}
      >
        <defs>
          <linearGradient id="ivory" x2=".3" y2="1">
            <stop stopColor="white" />
            <stop offset=".6" stopColor="#faffff" />
            <stop offset="1" stopColor="#c4e2e7" />
          </linearGradient>
          <linearGradient id="dentine" x2=".2" y2="1">
            <stop stopColor="#fff5d6" />
            <stop offset="1" stopColor="#e7c99a" />
          </linearGradient>
          <linearGradient id="gingiva" x2="0" y2="1">
            <stop stopColor="#edb2b8" />
            <stop offset="1" stopColor="#cd828d" />
          </linearGradient>
          <pattern
            id="pores"
            width="32"
            height="27"
            patternUnits="userSpaceOnUse"
          >
            <path
              fill="#e1c49e"
              d="M4 7Q6 1 13 6T8 12Q2 13 4 7M16 20Q25 11 29 19T19 25Z"
            />
          </pattern>
          <clipPath id="enamel-clip">
            <path d={enamel} />
          </clipPath>
          <path
            id="jaw"
            d="M103 246 Q133 234 161 246 C178 437 226 403 232 334 Q260 163 288 334 C294 403 342 437 359 246 Q387 234 417 246L405 337Q260 456 115 337Z"
          />
        </defs>
        <g className={`cross-section ${row ? "cross-section-faded" : ""}`}>
        <circle cx="260" cy="215" r="188" fill="#def2f0" />
        <circle
          cx="260"
          cy="215"
          r="200"
          stroke="#b9dedd"
          fill="none"
          strokeDasharray="3 6"
        />
        <use href="#jaw" fill="#f6e6cc" />
        <use href="#jaw" fill="url(#pores)" opacity=".8" />
        <path
          fill="url(#gingiva)"
          stroke="#c88490"
          d="M91 254Q91 210 140 212Q154 212 173 190L179 255Q153 238 91 254M429 254Q429 210 380 212Q366 212 347 190L341 255Q367 238 429 254"
        />
        {active === 4 && (
          <g className="extraction-socket">
            <path d="M177 240Q194 224 218 232Q260 244 302 232Q326 224 343 240L328 319Q260 365 192 319Z" fill="#9f6670" stroke="#80515c" strokeWidth="3" />
            <path d="M207 258Q260 278 313 258L301 309Q260 335 219 309Z" fill="#543e49" opacity=".72" />
          </g>
        )}
        <g key={active} className={"anatomy mode-" + active}>
          <g className="molar">
            <path
              d={root}
              className="tooth-root"
              fill={active === 1 ? "#86d9cf" : active === 6 ? "#b8eee8" : "url(#dentine)"}
              stroke={active === 1 ? "#0e7c86" : active === 6 ? "#5db8b2" : "#c39e76"}
              strokeWidth="2"
              onClick={() => select(1)}
            />
            <path
              d={enamel}
              fill={active === 5 ? "#99e0d8" : active === 6 ? "#e8fffc" : "url(#ivory)"}
              stroke={[5, 7, 6].includes(active) ? "#0e7c86" : "#91bac2"}
              strokeWidth="2"
              onClick={() => select(7)}
            />
            <path
              d="M176 210Q139 88 231 118Q260 129 289 118Q381 88 344 210L318 229Q260 185 202 229Z"
              fill="url(#dentine)"
              onClick={() => select(4)}
            />
            <path
              d="M214 78Q258 104 295 80"
              stroke="#8aacbc"
              strokeWidth="3"
              fill="none"
              onClick={() => select(5)}
            />
            <path
              d={pulp}
              className="pulp"
              fill={active === 0 ? "#0e7c86" : "#e59499"}
              stroke={active === 0 ? "#07545b" : "#ca6e79"}
              strokeWidth="2"
              onClick={() => select(0)}
            />
            <path
              d={nerve}
              fill="none"
              stroke={active === 0 ? "#baffed" : "#ae435c"}
              strokeWidth="4"
              onClick={() => select(8)}
            />
            {active === 1 && (
              <g
                className="implant"
                fill="#f4ffff"
                stroke="#0e7c86"
                strokeWidth="3"
              >
                <path d="M295 235H338L320 352H309Z" />
                {Array.from({ length: 7 }, (_, i) => (
                  <path
                    key={i}
                    d={`M${293 + i * 1.8} ${254 + i * 13}l${46 - i * 4} -9`}
                  />
                ))}
              </g>
            )}
            {active === 5 && (
              <path
                className="cap"
                d="M260 86C205 57 143 61 141 131Q140 146 145 159Q260 123 375 159Q380 146 379 131C377 61 315 57 260 86Z"
                fill="#80d5ca"
                stroke="#0e7c86"
                strokeWidth="3"
              />
            )}
            {active === 7 && (
              <g clipPath="url(#enamel-clip)">
                <path
                  className="glint"
                  fill="white"
                  d="M60 210L132 50H173L101 210ZM111 210L183 50H196L124 210Z"
                />
                <path className="whitening-sparkle sparkle-one" d="M178 105V91M171 98H185M173 93L183 103M183 93L173 103" />
                <path className="whitening-sparkle sparkle-two" d="M260 83V67M252 75H268M254 69L266 81M266 69L254 81" />
                <path className="whitening-sparkle sparkle-three" d="M342 105V91M335 98H349M337 93L347 103M347 93L337 103" />
              </g>
            )}
            {active === 8 && (
              <g transform="translate(265 176)">
                <circle className="signal" r="27" fill="#ae435c" />
                <circle r="9" fill="#ae435c" stroke="white" strokeWidth="3" />
              </g>
            )}
          </g>
          {active === 4 && (
            <g className="extraction-arrow" fill="none" stroke="#0e7c86" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M260 78V28M246 42L260 27L274 42" />
            </g>
          )}
        </g>
        </g>
        {row && <circle cx="260" cy="215" r="188" fill="#def2f0" />}
        {row && (
          <g className={`smile-scene ${active === 2 ? "braces-scene" : "aligner-scene"}`}>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const x = 142 + i * 47;
              const tilt = [-6, 3, -3, 4, -4, 6][i];
              const toothStyle = {
                "--tilt": `${tilt}deg`,
                animationDelay: `${i * 55}ms`,
              } as CSSProperties;
              return (
                <g key={i}>
                  <g transform={`translate(${x} 174)`}>
                    <g className="smile-tooth" style={toothStyle}>
                      <path d="M-20 -28Q0 -34 20 -28Q23 -25 22 -17L19 24Q18 31 10 32H-10Q-18 31 -19 24L-22 -17Q-23 -25 -20 -28Z" fill="url(#ivory)" stroke="#91bac2" strokeWidth="2" />
                    </g>
                  </g>
                  <g transform={`translate(${x} 256)`}>
                    <g className="smile-tooth" style={toothStyle}>
                      <path d="M-20 28Q0 34 20 28Q23 25 22 17L19 -24Q18 -31 10 -32H-10Q-18 -31 -19 -24L-22 17Q-23 25 -20 28Z" fill="url(#ivory)" stroke="#91bac2" strokeWidth="2" />
                    </g>
                  </g>
                </g>
              );
            })}
            <path className="smile-upper-gum" d="M112 139Q260 104 408 139L408 165Q260 132 112 165Z" />
            <path className="smile-lower-gum" d="M112 266Q260 300 408 266L408 312Q260 338 112 312Z" />
            {active === 2 ? (
              <g className="braces-hardware">
                <path d="M142 174H377M142 256H377" fill="none" stroke="#7895a0" strokeWidth="2.5" />
                {[0, 1, 2, 3, 4, 5].map((i) => {
                  const x = 142 + i * 47;
                  return (
                    <g key={i}>
                      <rect x={x - 6} y="168" width="12" height="12" rx="2.5" fill="#d9e4e8" stroke="#587986" strokeWidth="1.5" />
                      <rect x={x - 6} y="250" width="12" height="12" rx="2.5" fill="#d9e4e8" stroke="#587986" strokeWidth="1.5" />
                    </g>
                  );
                })}
              </g>
            ) : (
              <g className="aligner-trays">
                {[0, 1, 2, 3, 4, 5].map((i) => {
                  const x = 142 + i * 47;
                  return (
                    <g key={i}>
                      <path transform={`translate(${x} 174)`} d="M-22 -29Q0 -36 22 -29Q25 -25 24 -17L21 25Q19 34 10 35H-10Q-19 34 -21 25L-24 -17Q-25 -25 -22 -29Z" />
                      <path transform={`translate(${x} 256)`} d="M-22 29Q0 36 22 29Q25 25 24 17L21 -25Q19 -34 10 -35H-10Q-19 -34 -21 -25L-24 17Q-25 25 -22 29Z" />
                    </g>
                  );
                })}
                <path className="aligner-shine" d="M110 145L165 115H179L124 160ZM300 290L355 260H369L314 305Z" />
              </g>
            )}
          </g>
        )}
        {pins.map((_, i) => {
          const [x, y, tx, ty] = pins[i];
          const [a, b] =
            active === 4
              ? [tx, ty - 62]
              : active === 6
                ? [260 + (tx - 260) * 0.68, 215 + (ty - 215) * 0.68]
                : active === 8 && i === 8
                  ? [265, 176]
                  : active === 2 && i === 2
                    ? [283, 174]
                    : active === 3 && i === 3
                      ? [401, 148]
                      : [tx, ty];
          return (
            <g key={i} pointerEvents="none" opacity={active === i ? 1 : row ? 0 : 0.55}>
              <path
                d={`M${x} ${y} L${(x + a) / 2} ${y} L${a} ${b}`}
                stroke={active === i ? "#0e7c86" : "#507784"}
                strokeWidth={active === i ? 2 : 1.2}
                fill="none"
              />
              <circle
                cx={a}
                cy={b}
                r={active === i ? 6 : 3}
                fill="#0e7c86"
                stroke="white"
                strokeWidth="1.5"
              />
            </g>
          );
        })}
      </svg>
      {pins.map(([x, y], i) => (
        <button
          type="button"
          key={i}
          className="pin"
          style={{ left: `${x / 5.2}%`, top: `${y / 4.2}%` }}
          aria-label={`Show ${treatments[i][0]}`}
          aria-pressed={active === i}
          aria-controls="treatment-detail"
          title={treatments[i][0]}
          onClick={() => select(i)}
          onKeyDown={(e) => navigate(e, i, select)}
        >
          <span>{number(i)}</span>
        </button>
      ))}
    </div>
  );
}
export default function TreatmentIndex({ treatments, onBook }: Props) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const reduced = useReduced();
  function select(i: number) {
    setActive(i);
    setOpen(true);
  }
  function book(i: number) {
    return (
      <a
        className="btn coral"
        href="#book"
        aria-label={`Book this: ${treatments[i][0]}`}
        onClick={() => {
          onBook(treatments[i][0]);
          document
            .querySelector<HTMLInputElement>("#book input")
            ?.focus({ preventScroll: true });
        }}
      >
        <CalendarDays />
        Book this
      </a>
    );
  }
  return (
    <section
      id="treatments"
      className="wrap blockPad"
      aria-labelledby="index-heading"
      style={{ scrollMarginTop: "104px" }}
    >
      <h2 className="text-center" id="index-heading">
        Treatment index
      </h2>
      <div className="treatment-layout">
        <div data-group="index" className="treatment-list">
          {treatments.map(([name, desc], i) => {
            const expanded = open && active === i;
            return (
              <div
                key={name}
                className="treatment-item"
                data-selected={active === i}
                data-open={expanded}
              >
                <h3>
                  <motion.button
                    type="button"
                    className="treatment-toggle"
                    aria-label={name}
                    aria-expanded={expanded}
                    aria-controls={`panel-${i}`}
                    whileTap={reduced ? undefined : { scale: 0.98 }}
                    onClick={() => (expanded ? setOpen(false) : select(i))}
                    onKeyDown={(e) => navigate(e, i, select)}
                  >
                    <span className="index-num">{number(i)}</span>
                    {name}
                    {expanded ? <Minus /> : <Plus />}
                  </motion.button>
                  <button
                    type="button"
                    className="treatment-select"
                    aria-label={name}
                    aria-pressed={active === i}
                    aria-controls="treatment-detail"
                    onClick={() => select(i)}
                    onKeyDown={(e) => navigate(e, i, select)}
                  >
                    <span className="index-num">{number(i)}</span>
                    {name}
                    <ChevronRight />
                  </button>
                </h3>
                <div
                  id={`panel-${i}`}
                  className="treatment-panel"
                  hidden={!expanded}
                >
                  <p>{desc}</p>
                  {book(i)}
                </div>
              </div>
            );
          })}
        </div>
        <div className="treatment-view">
          <Tooth active={active} select={select} treatments={treatments} />
          <div className="treatment-detail" id="treatment-detail">
            <div aria-live="polite" aria-atomic="true">
              <h3>{treatments[active][0]}</h3>
              <p>{treatments[active][1]}</p>
            </div>
            {book(active)}
          </div>
        </div>
      </div>
    </section>
  );
}
