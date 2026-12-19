type Props = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  side: "left" | "right";
};

export function SponsorBanner({ src, alt, caption, width, height, side }: Props) {
  return (
    <figure
      className={`absolute top-[60px] z-10 hidden min-[1280px]:block ${
        side === "left" ? "left-[8px]" : "right-[3px]"
      }`}
      style={{ width }}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        className="block rounded-[14px]"
        style={{ width, height }}
      />
      <figcaption className="mt-[3px] text-center text-[10px] leading-[12px] tracking-[-0.04em] whitespace-nowrap text-caption uppercase">
        {caption}
      </figcaption>
    </figure>
  );
}
