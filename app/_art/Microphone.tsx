export function Microphone() {
  return (
    <svg
      className="microphone"
      viewBox="0 0 420 530"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern
          id="rei-dots"
          patternUnits="userSpaceOnUse"
          width="7"
          height="7"
        >
          <circle cx="2.6" cy="2.4" r="1.25" fill="#231f32" />
        </pattern>
        <g id="rei-microphone">
          <path d="M0 54V252 M-61 259H61" stroke="#1a2336" strokeWidth="11" />
          <path d="M0 54V249" stroke="#ffe5ae" strokeWidth="3" />
          <path
            d="M-64-22V13A64 64 0 0 0 64 13V-22"
            stroke="#1a2336"
            strokeWidth="13"
            fill="none"
          />
          <rect
            x="-49"
            y="-101"
            width="98"
            height="161"
            fill="#f3deae"
            stroke="#1a2336"
            strokeWidth="8"
            rx="47"
          />
          <rect
            x="-41"
            y="-91"
            width="82"
            height="144"
            fill="url(#rei-dots)"
            rx="38"
          />
          <path
            d="M-34-70H34M-46-49H46M-46-28H46M-45-7H45M-44 14H44M0-98V56"
            stroke="#1a2336"
            strokeWidth="10"
          />
          <path d="M-15 35H15" stroke="#de452b" strokeWidth="9" />
        </g>
      </defs>
      <rect width="420" height="530" fill="#d34030" />
      <path d="M0 0H85L382 530H113Z" fill="#f5c36d" />
      <path d="M420 0H345L63 530H332Z" fill="#ffe7b7" />
      <circle cx="270" cy="228" r="139" fill="url(#rei-dots)" />
      <path d="M0 398 420 303V530H0Z" fill="#1e2538" />
      <path d="M0 439 420 336M0 447 420 344" stroke="#e74f3b" strokeWidth="3" />
      <use
        href="#rei-microphone"
        transform="translate(268 234) rotate(9) scale(1.19)"
      />
      <path
        d="M321 96 371 39M344 122 396 99M274 86 279 31"
        stroke="#232337"
        strokeWidth="7"
      />
    </svg>
  )
}
