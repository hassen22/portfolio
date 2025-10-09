// Tech logos as React components
type LogoProps = { className?: string };

export const ReactLogo = ({ className }: LogoProps) => (
  <svg viewBox="0 0 256 256" className={className} aria-label="React" xmlns="http://www.w3.org/2000/svg">
    <g fill="none"><circle cx="128" cy="128" r="24" fill="#61DAFB"/>
      <g stroke="#61DAFB" strokeWidth="12">
        <ellipse rx="84" ry="32" cx="128" cy="128" transform="rotate(0 128 128)"/>
        <ellipse rx="84" ry="32" cx="128" cy="128" transform="rotate(60 128 128)"/>
        <ellipse rx="84" ry="32" cx="128" cy="128" transform="rotate(120 128 128)"/>
      </g>
    </g>
  </svg>
);

export const TypeScriptLogo = ({ className }: LogoProps) => (
  <svg viewBox="0 0 256 256" className={className} aria-label="TypeScript" xmlns="http://www.w3.org/2000/svg">
    <rect width="256" height="256" rx="24" fill="#3178C6"/>
    <path fill="#fff" d="M144 116h-24v88h-16v-88H80v-16h64v16zm24.4 40.4c-8.8-3.6-11.6-6-11.6-10.4 0-4 3.4-7.2 9.6-7.2 5 0 9.2 1.8 12.2 3.8l6-12.2c-4.6-3-10.8-4.8-17.8-4.8-16.2 0-26.6 9.4-26.6 22.4 0 11 7.8 17 20 21.8 8.8 3.4 11.8 6.2 11.8 10.6 0 4.6-3.8 7.8-11 7.8-5.6 0-11.4-2.2-15.4-4.8l-5.6 12.2c5.8 4 14 6 21.8 6 17.8 0 28.6-9 28.6-23 0-11.6-7.2-17.2-21-22z"/>
  </svg>
);

export const NodeLogo = ({ className }: LogoProps) => (
  <svg viewBox="0 0 256 272" className={className} aria-label="Node.js" xmlns="http://www.w3.org/2000/svg">
    <path fill="#68A063" d="M128 0l110.9 64v144L128 272 17.1 208V64z"/>
    <path fill="#fff" d="M173 178c-8 14-23 21-44 21-27 0-45-12-45-35 0-21 17-29 47-33 34-5 37-8 37-16 0-13-12-18-30-18-20 0-31 7-33 22h-23c2-26 24-41 56-41 31 0 54 14 54 38v68h-19l-0.3-6zM172 142c-5 4-15 6-33 9-20 3-28 8-28 18 0 10 10 16 26 16 19 0 35-8 35-25v-18z"/>
  </svg>
);

export const DockerLogo = ({ className }: LogoProps) => (
  <svg viewBox="0 0 256 198" className={className} aria-label="Docker" xmlns="http://www.w3.org/2000/svg">
    <path fill="#2496ED" d="M244 84c-9-1-17 4-21 12-13-8-25-3-30 8-7-3-14-2-20 3-9-13-26-12-36 1-8-5-18-4-25 2-9-12-26-11-35 1-16-6-29 5-31 19-24-10-37 9-34 28 3 21 23 40 62 40h92c38 0 64-18 73-46 6-17 3-41-15-68z"/>
    <rect x="38" y="68" width="28" height="20" fill="#1D63ED" rx="2"/>
    <rect x="70" y="68" width="28" height="20" fill="#1D63ED" rx="2"/>
    <rect x="102" y="68" width="28" height="20" fill="#1D63ED" rx="2"/>
    <rect x="70" y="44" width="28" height="20" fill="#1D63ED" rx="2"/>
    <rect x="102" y="44" width="28" height="20" fill="#1D63ED" rx="2"/>
    <rect x="134" y="44" width="28" height="20" fill="#1D63ED" rx="2"/>
  </svg>
);

export const GraphQLLogo = ({ className }: LogoProps) => (
  <svg viewBox="0 0 256 256" className={className} aria-label="GraphQL" xmlns="http://www.w3.org/2000/svg">
    <g fill="#E10098">
      <path d="M128 18l96 55v110l-96 55-96-55V73z" fillOpacity="0.1"/>
      <circle cx="128" cy="24" r="12"/>
      <circle cx="224" cy="80" r="12"/>
      <circle cx="224" cy="176" r="12"/>
      <circle cx="128" cy="232" r="12"/>
      <circle cx="32" cy="176" r="12"/>
      <circle cx="32" cy="80" r="12"/>
      <path d="M40 168h176v16H40z"/>
      <path d="M48 75l160 92-8 14L40 89z"/>
      <path d="M216 75L56 167l-8-14 160-92z"/>
    </g>
  </svg>
);

export const ReduxLogo = ({ className }: LogoProps) => (
  <svg viewBox="0 0 256 244" className={className} aria-label="Redux" xmlns="http://www.w3.org/2000/svg">
    <path fill="#764ABC" d="M177 144c9-1 16-9 16-18 0-10-8-18-18-18-13 0-22 13-18 25-13 3-27 4-40 1-6-12-18-20-32-20-20 0-36 16-36 36s16 36 36 36h3c3 6 7 12 12 17 24 23 57 27 84 13 21-11 34-32 34-54 0-31-24-59-65-68-2 6-4 12-6 18 29 7 49 27 49 51 0 14-8 28-23 36-20 10-45 7-62-9-3-3-6-7-8-11 14-2 27-7 38-15zM85 152c-10 0-18-8-18-18s8-18 18-18 18 8 18 18c0 3-1 6-2 8 5 1 11 1 16 0-2-4-3-9-3-14 0-30 27-54 60-54 6 0 11 1 17 2 2-6 4-12 5-18-7-2-14-3-22-3-46 0-83 32-83 73 0 8 1 15 4 22-4 1-8 2-12 2z"/>
  </svg>
);

export const TailwindLogo = ({ className }: LogoProps) => (
  <svg viewBox="0 0 256 154" className={className} aria-label="Tailwind" xmlns="http://www.w3.org/2000/svg">
    <path fill="#38BDF8" d="M128 0C96 0 80 20 72 40c8-8 20-12 32-12 30 0 36 20 52 24 8 2 20 0 28-12-8 20-24 40-56 40-32 0-48-20-56-40C56 60 40 80 8 80c32 0 48 20 56 40-8 8-20 12-32 12-30 0-36-20-52-24-8-2-20 0-28 12 8-20 24-40 56-40 32 0 48 20 56 40 8-20 24-40 56-40 32 0 48 20 56 40-8 8-20 12-32 12-30 0-36-20-52-24-8-2-20 0-28 12 8-20 24-40 56-40 32 0 48 20 56 40 8-20 24-40 56-40-32 0-48-20-56-40 8-8 20-12 32-12 30 0 36 20 52 24 8 2 20 0 28-12-8 20-24 40-56 40-32 0-48-20-56-40z"/>
  </svg>
);

export const TechLogos = [ReactLogo, TypeScriptLogo, NodeLogo, DockerLogo, GraphQLLogo, ReduxLogo, TailwindLogo];


