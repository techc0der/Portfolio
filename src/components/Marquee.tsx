const words = ['React', 'Node.js', 'NestJS', 'MongoDB', 'TypeScript', 'Next.js', 'PostgreSQL', 'Express'];

/** The strip from my Webworks site, in this site's colours. Decorative. */
export default function Marquee() {
  const half = [...words, ...words];
  return (
    <div aria-hidden className="marquee keep-color -rotate-1 overflow-hidden bg-tape py-4 text-black">
      <div className="marquee-track flex w-max">
        {[...half, ...half].map((word, i) => (
          <span key={i} className="flex items-center whitespace-nowrap font-drip text-xl leading-normal sm:text-2xl">
            <span className="px-6">{word}</span>
            <span className="text-base">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
