const TECHNOLOGIES = [
  "TypeScript",
  "React",
  "Next.js",
  "Three.js",
  "GSAP",
  "Node.js",
  "Figma",
  "MongoDB",
  "Framer Motion",
  "Express.js",
  "Tailwind CSS",
  "better auth",
];

function MarqueeGroup() {
  return (
    <div className="marquee-group">
      {TECHNOLOGIES.map((technology) => (
        <span key={technology}>{technology}</span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        <MarqueeGroup />
        <MarqueeGroup />
      </div>
    </div>
  );
}
