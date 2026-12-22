// Dock icons: the same paths as the live Framer icon set (24 viewBox, 1.5 stroke, round caps and joins).
// Only the outlines; the live icons' fill layers are fully transparent.
const Svg = ({ children }: { children: React.ReactNode }) => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const ICONS = {
  home: (
    <Svg>
      <path d="M 0 0 L 21 0" transform="translate(1.5 20.25)" />
      <path d="M 4.5 6 L 4.5 0 L 0 0 L 0 6" transform="translate(9.75 14.25)" />
      <path d="M 0 0 L 0 9.31" transform="translate(3.75 10.94)" />
      <path d="M 0 9.31 L 0 0" transform="translate(20.25 10.94)" />
      <path
        d="M 0 9.44 L 9.219 0.22 C 9.36 0.079 9.551 0 9.75 0 C 9.949 0 10.14 0.079 10.281 0.22 L 19.5 9.44"
        transform="translate(2.25 2.999)"
      />
    </Svg>
  ),
  work: (
    <Svg>
      <path d="M 0 0 L 3 0" transform="translate(10.5 10.5)" />
      <path
        d="M 0.75 13.5 C 0.336 13.5 0 13.164 0 12.75 L 0 0.75 C 0 0.336 0.336 0 0.75 0 L 17.25 0 C 17.664 0 18 0.336 18 0.75 L 18 12.75 C 18 13.164 17.664 13.5 17.25 13.5 Z"
        transform="translate(3 6)"
      />
      <path d="M 7.5 3 L 7.5 1.5 C 7.5 0.672 6.828 0 6 0 L 1.5 0 C 0.672 0 0 0.672 0 1.5 L 0 3" transform="translate(8.25 3)" />
      <path d="M 18 0 C 15.265 1.583 12.16 2.413 9 2.408 C 5.84 2.413 2.735 1.583 0 0.001" transform="translate(3 11.092)" />
    </Svg>
  ),
  experiments: (
    <Svg>
      <path d="M 0 0 L 7.5 0" transform="translate(8.25 3)" />
      <path
        d="M 10.5 0 L 10.5 6.294 L 16.392 16.114 C 16.532 16.345 16.535 16.634 16.402 16.869 C 16.27 17.104 16.02 17.25 15.75 17.25 L 0.75 17.25 C 0.48 17.25 0.23 17.105 0.097 16.869 C -0.036 16.634 -0.032 16.345 0.107 16.114 L 6 6.294 L 6 0"
        transform="translate(3.75 3)"
      />
      <path d="M 0 0.101 C 1.24 -0.131 3 -0.031 5.285 1.125 C 8.308 2.656 10.418 2.335 11.613 1.842" transform="translate(6.715 14.25)" />
    </Svg>
  ),
  about: (
    <Svg>
      <path d="M 0 3.694 C 1.151 1.428 3.477 0 6.019 0 C 8.561 0 10.887 1.428 12.037 3.694" transform="translate(5.981 14.997)" />
      <path d="M 0 9 C 0 4.029 4.029 0 9 0 C 13.971 0 18 4.029 18 9 C 18 13.971 13.971 18 9 18 C 4.029 18 0 13.971 0 9 Z" transform="translate(3 3)" />
      <path d="M 0 3.75 C 0 1.679 1.679 0 3.75 0 C 5.821 0 7.5 1.679 7.5 3.75 C 7.5 5.821 5.821 7.5 3.75 7.5 C 1.679 7.5 0 5.821 0 3.75 Z" transform="translate(8.25 7.5)" />
    </Svg>
  ),
  resume: (
    <Svg>
      <path
        d="M 14.25 18 L 0.75 18 C 0.336 18 0 17.664 0 17.25 L 0 0.75 C 0 0.336 0.336 0 0.75 0 L 9.75 0 L 15 5.25 L 15 17.25 C 15 17.664 14.664 18 14.25 18 Z"
        transform="translate(4.5 3)"
      />
      <path d="M 0 0 L 0 5.25 L 5.25 5.25" transform="translate(14.25 3)" />
      <path d="M 0 0 L 6 0" transform="translate(9 12.75)" />
      <path d="M 0 0 L 6 0" transform="translate(9 15.75)" />
    </Svg>
  ),
};
