export default function Hero() {
  return (
    <div className="hero">
      <svg
        className="art"
        viewBox="0 0 1000 210"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="top" x2=".4" y2="1">
            <stop stopColor="#ffab51" />
            <stop offset="1" stopColor="#ff6215" />
          </linearGradient>
          <linearGradient id="side">
            <stop stopColor="#ff9a39" />
            <stop offset=".52" stopColor="#fa5310" />
            <stop offset="1" stopColor="#dc4000" />
          </linearGradient>
          <g id="layer">
            <path
              fill="url(#side)"
              d="M-54 0v9q0 4 6 7l40 21q8 4 16 0l40-21q6-3 6-7V0Z"
            />
            <path
              fill="url(#top)"
              stroke="#ffb56c"
              d="M-49-6l41-21q8-4 16 0L49-6q10 6 0 12L8 27q-8 4-16 0L-49 6q-10-6 0-12Z"
            />
          </g>
        </defs>
        <g
          stroke="#ff883e"
          strokeWidth="1.7"
          strokeDasharray="5 6"
          strokeLinecap="round"
        >
          <path d="M-40 145Q25 161 82 119M153 99C210 90 222 167 288 125M714 115C779 59 790 115 859 104M921 110Q977 78 1031 103" />
        </g>
        <g fill="#ff812f">
          <circle cx="47" cy="139" r="4" />
          <circle cx="963" cy="94" r="4" />
          <path d="M65 63q10 0 10-12 0 12 10 12-10 0-10 12 0-12-10-12M943 156q10 0 10-12 0 12 10 12-10 0-10 12 0-12-10-12M794 56q6 0 6-8 0 8 6 8-6 0-6 8 0-8-6-8" />
        </g>
        <path
          stroke="#ff812f"
          strokeWidth="2"
          strokeLinecap="round"
          d="M277 124l12-1-3 12M707 114l10-3-1 10M201 60h10m-5-5v10M792 151h10m-5-5v10"
        />
        <g className="floating" transform="translate(130 101) rotate(-13)">
          <rect x="-47" y="-39" width="94" height="94" fill="#d9d9dc" rx="23" />
          <rect x="-47" y="-43" width="94" height="94" fill="#eeeeef" rx="23" />
          <rect
            x="-47"
            y="-47"
            width="94"
            height="94"
            fill="white"
            stroke="#e6e5e3"
            rx="23"
          />
          <image href="/github.svg" x="-30" y="-30" width="60" height="60" />
        </g>
        <g className="floating" transform="translate(875 81) rotate(9)">
          <use href="#layer" y="42" />
          <use href="#layer" y="21" />
          <use href="#layer" />
          <path d="M5-18L-21 3l18 1-3 14L21-3 3-4Z" fill="white" />
        </g>
      </svg>
      <h1>
        GitHub 转{" "}
        <span>
          CDN
          <svg aria-hidden="true" viewBox="0 0 140 12">
            <path
              d="M2 11Q41 -5 136 5Q142 7 134 8Q60 4 2 11"
              fill="currentColor"
            />
          </svg>
        </span>
      </h1>
      <p>将 GitHub 文件链接一键转换为高速 CDN 链接</p>
    </div>
  );
}
