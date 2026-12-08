// The hero illustration: a lounge at golden hour, drawn in flat layers.
// The room runs far past the viewBox so it fills any column shape without cropping the people.

const skylineFar = [[-380, 330], [-300, 270], [-215, 350], [-130, 300], [-40, 360], [30, 250], [110, 330], [190, 290], [300, 370], [390, 300], [470, 340], [560, 260], [650, 350], [740, 280], [830, 330], [920, 240], [1010, 340], [1100, 290], [1190, 360], [1280, 270]];
const skylineNear = [[-340, 430], [-190, 400], [-20, 450], [70, 390], [240, 440], [430, 420], [610, 455], [700, 400], [865, 430], [970, 385], [1130, 440], [1300, 410]];
const mullions = [-300, -135, 30, 195, 360, 640, 805, 970, 1135, 1300];

function Room() {
  return (
    <g>
      <rect x="-500" y="-500" width="2000" height="1100" fill="url(#sc-sky)" />
      <circle cx="702" cy="372" r="52" fill="#ffe3b8" />
      {skylineFar.map(([x, y]) => <rect key={x} x={x} y={y} width="62" height={580 - y} fill="#c9b6df" />)}
      {skylineNear.map(([x, y]) => (
        <g key={x} fill="#ab95c9">
          <rect x={x} y={y} width="92" height={580 - y} />
          <path d={`M${x + 18} ${y + 16}v120M${x + 40} ${y + 16}v120M${x + 62} ${y + 16}v120`} stroke="#c9b6df" strokeWidth="5" strokeDasharray="7 11" />
        </g>
      ))}
      {mullions.map((x) => <rect key={x} x={x} y="230" width="9" height="345" fill="url(#sc-frame)" />)}
      <rect x="-500" y="566" width="2000" height="16" fill="#f7efea" />
      <rect x="-500" y="580" width="2000" height="800" fill="url(#sc-floor)" />
      {/* Afternoon light falling through the windows */}
      <path d="M205 580H350L190 900H-40Z M650 580H795L750 900H520Z" fill="#fff3dd" opacity="0.55" />
      <ellipse cx="500" cy="724" rx="400" ry="38" fill="#e3d2e4" />
      <ellipse cx="500" cy="724" rx="330" ry="28" fill="#ddc9e0" />
    </g>
  );
}

function Plant({ x, y, flip }) {
  const leaf = 'M0 0C-30-8-46-40-40-74C-8-66 8-36 0 0Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <ellipse cx="0" cy="150" rx="46" ry="8" fill="#c9b3cf" />
      <path d="M0 0V60M0 24L-26-24M0 8L30-40" stroke="#66745a" strokeWidth="4" fill="none" />
      {[[-26, -24, -18, '#7f9172'], [30, -40, 52, '#6f8264'], [0, -4, 6, '#8d9d7e'], [-6, 40, -62, '#6f8264'], [8, 34, 70, '#7f9172'], [12, -14, 98, '#8d9d7e']].map(([a, b, r, fill]) => (
        <path key={r} d={leaf} transform={`translate(${a} ${b}) rotate(${r})`} fill={fill} />
      ))}
      <path d="M-34 52H34L26 150H-26Z" fill="#f6efe8" />
      <path d="M8 52H34L26 150H8Z" fill="#e8dcd5" />
    </g>
  );
}

// Drawn once for the left side; the right side is the same chair mirrored.
function Chair() {
  return (
    <g>
      <path d="M196 628L180 718M338 628L356 718M232 630L226 700" stroke="#a9834f" strokeWidth="7" strokeLinecap="round" />
      <path d="M146 478C146 444 188 440 202 468C222 520 232 562 286 570H348C376 574 378 628 348 636H212C170 636 146 566 146 478Z" fill="#a98fd0" />
      <path d="M163 470C174 456 190 458 198 474C216 524 228 566 286 574H348C362 576 368 586 366 598H258C206 596 180 552 163 470Z" fill="#c4aee3" />
    </g>
  );
}

function Mentor() {
  return (
    <g>
      <path d="M268 584L336 586L322 700" stroke="#b79f86" strokeWidth="34" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M306 697H338Q354 700 356 712H308Z" fill="#ded6d2" />
      <path d="M234 592C226 534 232 478 260 458Q283 444 308 458C326 484 320 544 310 594Z" fill="#4b3478" />
      <path d="M262 454Q284 478 306 456L296 450H272Z" fill="#f4eee9" />
      <path d="M262 592H372" stroke="#d3bfa5" strokeWidth="44" strokeLinecap="round" fill="none" />
      <path d="M374 592L388 692" stroke="#d3bfa5" strokeWidth="31" strokeLinecap="round" fill="none" />
      <path d="M372 696H402Q424 698 427 714H374Z" fill="#fbf8f5" />
      <path d="M374 710H427V716H374Z" fill="#c9bcb8" />
      <path d="M275 428H298V456Q287 466 275 456Z" fill="#b97d5f" />
      <path d="M266 392C268 366 318 364 320 395V404L329 418L320 421C320 434 311 442 298 442C279 442 266 421 266 392Z" fill="#c98d6c" />
      <path d="M268 428C250 410 246 372 268 360C284 346 318 352 326 370C330 380 326 386 320 390C308 380 296 380 291 390C289 398 291 404 284 408C278 404 272 408 276 418Z" fill="#2c1d33" />
      <circle cx="282" cy="406" r="6" fill="#b97d5f" />
      <circle cx="309" cy="399" r="2.6" fill="#2c1d33" />
      <path d="M303 391L317 390M308 428Q313 430 318 427" stroke="#2c1d33" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path d="M277 478L300 538L362 514" stroke="#5d438f" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M362 506Q374 500 380 504L396 496Q402 498 398 503L388 509L399 509Q403 515 396 517L378 523Q368 526 362 521Z" fill="#c98d6c" />
    </g>
  );
}

function Learner() {
  return (
    <g>
      <path d="M268 586L334 590L318 696" stroke="#b9a692" strokeWidth="33" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M304 694H332Q350 698 352 712H306Z" fill="#ded6d2" />
      <path d="M236 592C230 540 246 486 276 468Q298 456 318 470C332 500 318 548 308 594Z" fill="#c9a27e" />
      <path d="M262 590L358 578" stroke="#e4d6c4" strokeWidth="42" strokeLinecap="round" fill="none" />
      <path d="M360 578L374 690" stroke="#e4d6c4" strokeWidth="28" strokeLinecap="round" fill="none" />
      <path d="M362 694H390Q412 697 416 713H364Z" fill="#fbf8f5" />
      <path d="M364 709H416V715H364Z" fill="#c9bcb8" />
      <path d="M284 442H304V468Q294 476 284 468Z" fill="#a96f52" />
      <circle cx="262" cy="384" r="23" fill="#33202f" />
      <path d="M275 408C277 382 326 380 328 411V419L336 431L328 434C327 447 319 455 308 455C290 455 275 435 275 408Z" fill="#bd8263" />
      <path d="M284 446C262 436 256 396 278 380C296 368 326 376 330 398C310 400 300 396 292 390C294 406 288 414 288 420C280 418 280 434 292 446Z" fill="#33202f" />
      <circle cx="290" cy="424" r="5.5" fill="#a96f52" />
      <circle cx="290" cy="436" r="5" fill="none" stroke="#d8ac5f" strokeWidth="2.5" />
      <circle cx="317" cy="413" r="2.6" fill="#33202f" />
      <path d="M311 405L324 405M314 441Q320 444 326 440" stroke="#33202f" strokeWidth="2.3" strokeLinecap="round" fill="none" />
      <path d="M286 490L324 558L329 466" stroke="#b88f6b" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M319 470Q315 454 325 449Q338 445 340 455Q338 468 331 473Z" fill="#bd8263" />
    </g>
  );
}

function Table() {
  return (
    <g>
      <ellipse cx="500" cy="710" rx="66" ry="10" fill="#c7afcd" />
      <path d="M458 546H542V702Q500 716 458 702Z" fill="#f3eae4" />
      {[468, 481, 494, 507, 520, 533].map((x) => <path key={x} d={`M${x} 550V704`} stroke="#ded0cc" strokeWidth="3" />)}
      <ellipse cx="500" cy="545" rx="108" ry="17" fill="#d9cac6" />
      <ellipse cx="500" cy="539" rx="108" ry="17" fill="#fbf6f1" />
      {/* Laptop, mug, notebooks */}
      <path d="M436 538L424 484Q423 478 430 478H486Q492 478 493 484L502 538Z" fill="#8a78ab" />
      <circle cx="462" cy="508" r="5" fill="#f3eae4" />
      <path d="M432 536H508L516 543H440Z" fill="#6f5d91" />
      <path d="M540 518H562V538Q551 545 540 538Z" fill="#fff" />
      <path d="M562 522q10 1 0 12" stroke="#fff" strokeWidth="3.5" fill="none" />
      <path d="M570 530H600V537H570Z" fill="#c9a27e" />
      <path d="M572 523H598V530H572Z" fill="#7a5bb0" />
    </g>
  );
}

function Books() {
  return (
    <g transform="translate(335 10)" fontFamily="'DM Serif Display', serif" fontSize="17" textAnchor="middle">
      <ellipse cx="172" cy="777" rx="104" ry="9" fill="#cdb7d2" />
      {[['DSA', 100, 696, 132, '#5a3d92', '#fbf3e7'], ['Java', 92, 722, 150, '#eadfcb', '#3a2466'], ['React', 82, 748, 166, '#7a5bb0', '#fbf3e7']].map(([name, x, y, w, fill, ink]) => (
        <g key={name}>
          <rect x={x} y={y} width={w} height="26" rx="3" fill={fill} />
          <path d={`M${x + w - 24} ${y + 4}H${x + w - 2}V${y + 22}H${x + w - 24}Z`} fill="#fffaf3" />
          <text x={x + (w - 20) / 2} y={y + 19} fill={ink}>{name}</text>
        </g>
      ))}
    </g>
  );
}

function Backpack() {
  return (
    <g>
      <ellipse cx="892" cy="720" rx="46" ry="7" fill="#c7afcd" />
      <path d="M866 652q4-26 26-24t24 26" stroke="#8d6f9f" strokeWidth="7" fill="none" />
      <path d="M856 680Q858 646 892 646T928 682L924 712Q922 720 912 720H870Q860 720 859 712Z" fill="#a98bb8" />
      <path d="M868 686H916V710H868Z" fill="#96789f" />
      <path d="M872 692H912" stroke="#d8ac5f" strokeWidth="2.5" />
    </g>
  );
}

// Solid objects hanging in the room, each drifting at its own pace.
function Objects() {
  return (
    <g>
      <g className="lp-float" style={{ animationDelay: '-1s' }}>
        <g transform="translate(508 52) rotate(-7)">
          <path d="M-42 8V40Q0 62 42 40V8Z" fill="#3d276b" />
          <path d="M-86 0L0-34L86 0L0 34Z" fill="#5a3d92" />
          <path d="M-86 0L0 34L86 0V7L0 41L-86 7Z" fill="#35215f" />
          <path d="M0 0Q44 4 58 18V54" stroke="#d8ac5f" strokeWidth="3.5" fill="none" />
          <path d="M51 52H65L69 78H47Z" fill="#d8ac5f" />
          <circle r="6" fill="#d8ac5f" />
        </g>
      </g>

      <g className="lp-float" style={{ animationDelay: '-4s' }}>
        <g transform="translate(244 164) rotate(-9)" fill="none" strokeWidth="19" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-34-32L-66 0L-34 32M34-32L66 0L34 32M13-42L-13 42" stroke="#4b3478" transform="translate(7 8)" />
          <path d="M-34-32L-66 0L-34 32M34-32L66 0L34 32M13-42L-13 42" stroke="#9a7bd0" />
        </g>
      </g>

      <g className="lp-float" style={{ animationDelay: '-2.5s' }}>
        <g transform="translate(500 238) rotate(5)">
          <rect x="-50" y="-66" width="112" height="146" rx="3" fill="#b9a0c9" opacity="0.5" />
          <path d="M-56-72H36L56-52V72H-56Z" fill="#fffdf9" />
          <path d="M36-72V-52H56Z" fill="#e6dad3" />
          <circle cx="-32" cy="-46" r="13" fill="#c4aee3" />
          <path d="M-12-52H24M-12-40H12" stroke="#3a2466" strokeWidth="5" strokeLinecap="round" />
          <path d="M-42-16H40M-42-3H34M-42 10H42M-42 36H26M-42 49H38" stroke="#cbbfd3" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M-42 25H-8" stroke="#d8ac5f" strokeWidth="5" strokeLinecap="round" />
        </g>
      </g>

      <g className="lp-float" style={{ animationDelay: '-5.5s' }}>
        <g transform="translate(768 158) rotate(8)">
          <path d="M-30-36Q-60-38-52-12Q-46 8-20 8M30-36Q60-38 52-12Q46 8 20 8" stroke="#c99a4e" strokeWidth="7" fill="none" />
          <path d="M-34-48H34Q34 14 0 22Q-34 14-34-48Z" fill="#d8ac5f" />
          <path d="M-22-48H-8Q-12-6 0 21Q-22 6-22-48Z" fill="#eecb86" />
          <path d="M-6 20H6V42H-6Z" fill="#c99a4e" />
          <path d="M-24 42H24L28 56H-28Z" fill="#35215f" />
        </g>
      </g>
    </g>
  );
}

export default function Scene() {
  return (
    <svg
      className="lp-scene"
      viewBox="10 0 940 800"
      preserveAspectRatio="xMidYMax meet"
      role="img"
      aria-label="Two people talking over a laptop in a sunlit lounge, with a graduation cap, a resume, a trophy and books on DSA, Java and React around them"
    >
      <defs>
        <linearGradient id="sc-sky" x1="0" y1="0" x2="0" y2="600" gradientUnits="userSpaceOnUse">
          <stop offset="0.12" stopColor="#cdc3ea" stopOpacity="0" />
          <stop offset="0.5" stopColor="#d9c9e8" />
          <stop offset="0.65" stopColor="#ecd4e2" />
          <stop offset="1" stopColor="#fbe3cb" />
        </linearGradient>
        <linearGradient id="sc-floor" x1="0" y1="580" x2="0" y2="900" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#e6d6e0" />
          <stop offset="1" stopColor="#f4e9e4" />
        </linearGradient>
        <linearGradient id="sc-frame" x1="0" y1="230" x2="0" y2="440" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f7efea" stopOpacity="0" />
          <stop offset="1" stopColor="#f7efea" />
        </linearGradient>
      </defs>

      <Room />
      <Plant x={84} y={560} />
      <Plant x={944} y={556} flip />
      <Chair />
      <g transform="translate(1000 0) scale(-1 1)"><Chair /></g>
      <Mentor />
      <g transform="translate(1000 0) scale(-1 1)"><Learner /></g>
      <Table />
      <Books />
      <Backpack />
      <Objects />
    </svg>
  );
}
