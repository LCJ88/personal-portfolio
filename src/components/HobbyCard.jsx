import MediaBlock from './MediaBlock';
import './HobbyCard.css';

export default function HobbyCard({ title, caption, media }) {
  return (
    <article className="hobby-card">
      <div className="hobby-card__media">
        <MediaBlock src={media || null} title={title} />
        <div className="hobby-card__overlay" />
      </div>
      <div className="hobby-card__text">
        <h3 className="hobby-card__title">{title}</h3>
        <p className="hobby-card__caption">{caption}</p>
      </div>
    </article>
  );
}
