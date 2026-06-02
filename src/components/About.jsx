import { about } from '../content';
import './About.css';

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about__inner">
        <div className="about__quote">
          <blockquote>"{about.pullQuote}"</blockquote>
        </div>
        <div className="about__body">
          <p>{about.body}</p>
        </div>
      </div>
    </section>
  );
}
