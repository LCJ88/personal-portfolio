import { hobbies } from '../content';
import HobbyCard from './HobbyCard';
import './Hobbies.css';

export default function Hobbies() {
  return (
    <section id="hobbies" className="hobbies">
      <div className="hobbies__inner">
        <div className="hobbies__header">
          <h2 className="hobbies__title">Life Outside Work</h2>
          <p className="hobbies__sub">The things that keep me curious.</p>
        </div>
        <div className="hobbies__grid">
          {hobbies.map((h) => (
            <HobbyCard key={h.id} {...h} />
          ))}
        </div>
      </div>
    </section>
  );
}
