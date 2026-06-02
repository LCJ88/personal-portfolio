import { hero } from '../content';
import './Hero.css';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero__text">
        <h1 className="hero__headline">{hero.headline}</h1>
        <p className="hero__sub">{hero.subheadline}</p>
        <a href="#portfolio" className="hero__cta">{hero.cta}</a>
      </div>
      <div className="hero__photo-wrap">
        <div className="hero__photo-shadow" />
        <div className="hero__photo">
          <img src={hero.photo} alt="Lewis Jan" className="hero__img" />
          <div className="hero__photo-placeholder">
            <span>Photo coming soon</span>
          </div>
        </div>
      </div>
    </section>
  );
}
