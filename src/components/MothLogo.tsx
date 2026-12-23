interface MothLogoProps {
  className?: string;
  size?: number;
}

export function MothLogo({ className = "text-[#DDD8CA]", size = 36 }: MothLogoProps) {
  return (
    <svg
      width={size}
      height={size * 0.56}
      viewBox="0 0 200 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Black Moth FPV Logo"
    >
      {/* Antenas */}
      <path
        d="M95 36L88 18L76 12"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="square"
      />
      <path
        d="M105 36L112 18L124 12"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="square"
      />

      {/* Cuerpo central alargado */}
      <path
        d="M100 22L108 42L106 82L100 106L94 82L92 42L100 22Z"
        fill="currentColor"
      />

      {/* Ala izquierda angular */}
      <path
        d="M91 44L54 14L6 6L30 58L48 64L34 72L52 94L89 68L91 44Z"
        fill="currentColor"
      />
      {/* Corte geométrico FPV izquierdo */}
      <path
        d="M28 24L60 36L78 52"
        stroke="#10110F"
        strokeWidth="4.5"
        strokeLinecap="square"
      />

      {/* Ala derecha angular */}
      <path
        d="M109 44L146 14L194 6L170 58L152 64L166 72L148 94L111 68L109 44Z"
        fill="currentColor"
      />
      {/* Corte geométrico FPV derecho */}
      <path
        d="M172 24L140 36L122 52"
        stroke="#10110F"
        strokeWidth="4.5"
        strokeLinecap="square"
      />
    </svg>
  );
}