import { useState } from "react";

type GameFigureProps = {
  src: string;
  alt: string;
  caption: string;
  sourceLabel: string;
  sourceUrl: string;
  className?: string;
};

export function GameFigure({
  src,
  alt,
  caption,
  sourceLabel,
  sourceUrl,
  className = "",
}: GameFigureProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`game-figure min-w-0 ${className}`}>
      {failed ? (
        <div className="game-figure-fallback">
          <span>Изображение сейчас недоступно.</span>
          <a href={sourceUrl} target="_blank" rel="noopener noreferrer">
            Открыть источник ↗
          </a>
        </div>
      ) : (
        <a
          className="game-figure-media"
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Открыть источник изображения: ${caption}`}
        >
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
          />
        </a>
      )}
      <figcaption className="game-figure-caption">
        <span>{caption}</span>
        <a href={sourceUrl} target="_blank" rel="noopener noreferrer">
          {sourceLabel} ↗
        </a>
      </figcaption>
    </figure>
  );
}
