import YouTubeEmbed from './YouTubeEmbed';
import './ProjectCard.css';

export default function ProjectCard({ company, role, description, youtubeId, link }) {
  return (
    <article className="project-card">
      <YouTubeEmbed videoId={youtubeId} title={`${company} — ${role}`} />
      <div className="project-card__body">
        <p className="project-card__role">{role}</p>
        <h3 className="project-card__company">{company}</h3>
        <p className="project-card__desc">{description}</p>
        {link && (
          <a href={link} className="project-card__link" target="_blank" rel="noopener noreferrer">
            View project →
          </a>
        )}
      </div>
    </article>
  );
}
