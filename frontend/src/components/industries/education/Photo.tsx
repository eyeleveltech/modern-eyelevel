/** A picture from public/education, with a smaller copy for phones. */
export function Photo({
  name,
  alt,
  sizes,
}: {
  name: string;
  alt: string;
  sizes: string;
}) {
  const path = `/education/${name}`;
  return (
    <img
      src={`${path}.webp`}
      srcSet={`${path}-640.webp 640w, ${path}.webp 1100w`}
      sizes={sizes}
      width={1100}
      height={618}
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  );
}
