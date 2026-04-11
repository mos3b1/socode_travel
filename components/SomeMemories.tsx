"use client";

const images = [
  {
    id: 1,
    src: "/home.png",
    alt: "Wedding couple",
  },
  {
    id: 2,
    src: "/home.png",
    alt: "Wedding ceremony",
  },
 
  {
    id: 3,
    src: "/home.png",
    alt: "Wedding reception",
  },
  {
    id: 4,
    src: "/home.png",
    alt: "Wedding rings",
  },
  {
    id: 5,
    src: "/home.png",
    alt: "Bride portrait",
  },
  {
    id: 6,
    src: "/home.png",
    alt: "Wedding dance",
  },
  {
    id: 7,
    src: "/home.png",
    alt: "Wedding bouquet",
  },
  {
    id: 8,
    src: "/home.png",
    alt: "Couple portrait",
  },
  {
    id: 9,
    src: "/home.png",
    alt: "Couple portrait",
  },
];

// Split into two rows for visual depth
const rowOne = images.slice(0, 4);
const rowTwo = images.slice(4, 8);

interface MarqueeRowProps {
  items: typeof images;
  reverse?: boolean;
  speed?: string; // e.g. "40s"
}

function MarqueeRow({ items, reverse = false, speed = "35s" }: MarqueeRowProps) {
  // Duplicate items to create seamless loop
  const track = [...items, ...items, ...items];
  const animationStyle = {
    animationName: reverse ? "marquee-reverse" : "marquee",
    animationDuration: speed,
    animationTimingFunction: "linear",
    animationIterationCount: "infinite",
  } as const;

  return (
    <div className="overflow-hidden w-full">
      <div
        className="flex w-max gap-4"
        style={animationStyle}
      >
        {track.map((img, i) => (
          <div
            key={`${img.id}-${i}`}
            className="group relative h-48 w-72 shrink-0 overflow-hidden rounded-3xl"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={img.src}
              alt={img.alt}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* subtle overlay */}
            <div className="absolute inset-0 bg-[#1A1A18]/10 transition-colors duration-300 group-hover:bg-transparent" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SomeMemories() {
  return (
    <section
      id="memories"
      className="w-full py-24 overflow-hidden"
    >
      {/* Header */}
      <div className="flex flex-col items-center text-center gap-4 mb-16 px-6">
      
        <h2 className="text-[2.6rem] lg:text-[3.8rem] leading-[1.06] tracking-tight text-[#1A1A18]">
          Memories we&apos;ve{" "}
          <em className="italic text-primary">captured.</em>
        </h2>
        <p className="text-[0.9rem] font-light leading-[1.85] text-[#7A7A75] max-w-md">
          Every frame tells a story. A glimpse into the moments we&apos;ve been
          trusted to preserve forever.
        </p>
        <div className="w-10 h-px bg-primary mt-1" />
      </div>

      {/* Marquee rows */}
      <div className="flex flex-col gap-4">
        <MarqueeRow items={rowOne} speed="40s" />
        <MarqueeRow items={rowTwo} reverse speed="32s" />
      </div>

    
    </section>
  );
}