import { projects } from '../content';
import ProjectCard from './ProjectCard';
import './Portfolio.css';

export default function Portfolio() {
  return (
    <section id="portfolio" className="portfolio">
      <div className="portfolio__inner">
        <div className="portfolio__header">
          <h2 className="portfolio__title">Selected Work</h2>
          <p className="portfolio__sub">A few projects I'm proud of.</p>
        </div>
        <div className="portfolio__grid">
          {projects.map((p) => (
            <ProjectCard key={p.id} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}
