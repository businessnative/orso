import Image from "next/image";

/** Hangulatkép: belépéskor lassan „kifeszül", fölé érve finoman közelít. */
export function Photo({
  src,
  alt,
  ratio = "3 / 2",
  sizes = "(min-width: 1000px) 50vw, 100vw",
  className,
  priority = false,
  caption,
}: {
  src: string;
  alt: string;
  ratio?: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
  caption?: string;
}) {
  return (
    <figure className={`photo ${className ?? ""}`}>
      <div className="photo__frame" style={{ aspectRatio: ratio }}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="photo__img" />
      </div>
      {caption && <figcaption className="mono">{caption}</figcaption>}
    </figure>
  );
}
