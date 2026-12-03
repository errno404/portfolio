// A screenshot with a caption. Clicking opens the full image, so small UI text stays readable on a phone.
export default function Figure({ src, alt, caption }) {
  return (
    <figure className="fig">
      <a href={src} target="_blank" rel="noreferrer" aria-label={`Open full size: ${alt}`}>
        <img src={src} alt={alt} loading="lazy" width="1600" />
      </a>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
