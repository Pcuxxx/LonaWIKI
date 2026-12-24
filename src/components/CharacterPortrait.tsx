import { useState } from "react";
import { ImageOff, UserRound } from "lucide-react";
import type { CharacterPortraitData } from "../data/character-portraits";

type CharacterPortraitProps = {
  name: string;
  portrait: CharacterPortraitData;
};

export function CharacterPortrait({ name, portrait }: CharacterPortraitProps) {
  const [failed, setFailed] = useState(false);
  const hasImage = Boolean(portrait.src) && !failed;

  return (
    <figure className={`character-portrait character-portrait--${portrait.kind}`}>
      <div className="character-portrait-frame">
        {hasImage ? (
          <a
            href={portrait.sourceUrl ?? portrait.src}
            target="_blank"
            rel="noopener noreferrer"
            className="character-portrait-link"
            aria-label={`Открыть источник изображения: ${name}`}
          >
            <img
              src={portrait.src}
              alt={portrait.alt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setFailed(true)}
            />
          </a>
        ) : (
          <div className="character-portrait-empty" role="img" aria-label={portrait.alt}>
            {failed ? <ImageOff aria-hidden="true" /> : <UserRound aria-hidden="true" />}
            <span>{name}</span>
            <small>
              {failed
                ? "Источник временно недоступен"
                : "Публичный портрет не найден"}
            </small>
          </div>
        )}
      </div>
      <figcaption className="character-portrait-caption">
        <span>{failed ? "Изображение не загрузилось" : portrait.caption}</span>
        {portrait.sourceUrl && (
          <a href={portrait.sourceUrl} target="_blank" rel="noopener noreferrer">
            {portrait.sourceLabel ?? "Источник"} ↗
          </a>
        )}
      </figcaption>
    </figure>
  );
}
