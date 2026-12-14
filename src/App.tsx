import { Fragment, useEffect, useRef, useState, type FormEvent } from 'react';
import hero from './assets/hero-travel.webp';
import beach from './assets/beach-destination.webp';
import hills from './assets/mountain-adventure.webp';
import palace from './assets/heritage-palace.webp';
import { useReveal } from './useReveal';

const PHONE = '+91 86606 66855';
const MAIL = 'naveen@nktoursandtravells.com';
const wa = (text: string) => `https://wa.me/918660666855?text=${encodeURIComponent(text)}`;
const trips = [
  { name: 'Coastal Paradise', place: 'Kapu Beach, Udupi', days: 2, price: '2,999', img: beach, tags: 'Beaches, local food, sunsets' },
  { name: 'Mountain Adventure', place: 'Western Ghats', days: 3, price: '4,499', img: hills, tags: 'Trekking, wildlife, photography' },
  { name: 'Heritage Journey', place: 'Mysore Palace', days: 2, price: '3,499', img: palace, tags: 'Palace tours, culture, crafts' },
];
const services = [
  ['Cars and transfers', 'AC vehicles with drivers for local and outstation trips.'],
  ['Hotels', 'Stays picked to suit your route and budget.'],
  ['Guided tours', 'Local guides who know the places and their stories.'],
  ['Photography', 'Someone to photograph the trip for you.'],
  ['Food experiences', 'Local cuisine stops, with dietary needs considered.'],
  ['Flight booking', 'Help finding and booking flights.'],
];

export default function App() {
  const [to, setTo] = useState('');
  const car = useRef<HTMLSpanElement>(null);
  const bg = useRef<HTMLImageElement>(null);
  const lane = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useReveal();
  useEffect(() => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      car.current!.style.left = `calc(${max > 0 ? Math.min(1, scrollY / max) : 0} * (100% - 46px))`;
      const box = lane.current!, row = track.current!;
      const wide = !calm && innerWidth > 900 && innerHeight > 620;
      box.classList.toggle('pinned', wide);
      const extra = wide ? Math.max(0, row.scrollWidth - row.parentElement!.clientWidth) : 0;
      box.style.height = wide ? `${innerHeight + extra}px` : '';
      row.style.transform = wide ? `translateX(${-Math.min(extra, Math.max(0, -box.getBoundingClientRect().top))}px)` : '';
      if (!calm && scrollY < innerHeight) bg.current!.style.transform = `translateY(${scrollY * .25}px) scale(1.08)`;
    };
    onScroll(); addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); };
  }, []);

  const pick = (place: string) => { setTo(place); document.getElementById('book')!.scrollIntoView({ behavior: 'smooth' }); };
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    open(wa(`Hi! I would like a quote.\nName: ${f.get('name')}\nPickup: ${f.get('from')}\nGoing to: ${f.get('to')}\nDate: ${f.get('date')}\nPeople: ${f.get('people')}`), '_blank', 'noopener');
  };

  return (
    <>
      <header>
        <a href="#top" className="logo">Car Rentals</a>
        <nav><a href="#trips">Trips</a><a href="#services">Services</a><a href="#book" className="plate">Get a quote</a></nav>
        <div className="road" aria-hidden="true"><span ref={car}><i /><i /></span></div>
      </header>
      <main id="top">
        <section className="hero">
          <img ref={bg} src={hero} alt="" />
          <div>
            <h1>{['From', 'keys', 'to', 'comfort.'].map((w, i) => <Fragment key={w}><span style={{ animationDelay: `${i * .12}s` }}>{w}</span> </Fragment>)}</h1>
            <p>Car rentals and tour packages across South India, with a driver who knows the road.</p>
            <a className="btn" href="#book">Plan your trip</a>
            <a className="btn ghost" href={`tel:${PHONE.replace(/ /g, '')}`}>Call {PHONE}</a>
          </div>
        </section>

        <section id="trips" ref={lane}>
          <div className="pin">
          <h2 data-reveal>Popular trips</h2>
          <div className="window"><div className="trips" ref={track}>{trips.map((t, i) => (
            <article key={t.name} data-reveal style={{ transitionDelay: `${i * 110}ms` }}>
              <div className="photo"><img src={t.img} alt={t.place} loading="lazy" /></div>
              <div className="stone">
                <div className="cap">{t.place}</div>
                <h3>{t.name}</h3>
                <p>{t.tags}</p>
                <p className="price">From ₹{t.price} <small>for {t.days} days</small></p>
                <button onClick={() => pick(t.place)}>Plan this trip</button>
              </div>
            </article>))}
            <a className="more" href="#book">Somewhere else? <b>Tell us the route</b></a>
          </div></div>
          </div>
        </section>

        <section id="services" className="green">
          <h2 data-reveal>What we arrange</h2>
          <ul>{services.map(([name, text], i) => <li key={name} data-reveal style={{ transitionDelay: `${(i % 3) * 90}ms` }}><h3>{name}</h3><p>{text}</p></li>)}</ul>
        </section>

        <section id="book" className="book">
          <div data-reveal>
            <h2>Tell us the route</h2>
            <p>Fill this in and it opens WhatsApp with your message ready. You review it before sending.</p>
            <p><a href={`tel:${PHONE.replace(/ /g, '')}`}>{PHONE}</a><br /><a href={`mailto:${MAIL}`}>{MAIL}</a></p>
          </div>
          <form onSubmit={send} data-reveal>
            <label>Your name<input name="name" required autoComplete="name" /></label>
            <label>Pickup from<input name="from" required /></label>
            <label>Going to<input name="to" required value={to} onChange={(e) => setTo(e.target.value)} /></label>
            <label>Date<input name="date" type="date" required min={new Date().toLocaleDateString('en-CA')} /></label>
            <label>People<input name="people" type="number" min="1" max="50" defaultValue="2" required /></label>
            <button className="btn">Continue on WhatsApp</button>
          </form>
        </section>
      </main>
      <footer>
        <div className="giant" aria-hidden="true"><span>Feeling happy to drive for you • Feeling happy to drive for you • </span></div>
        Car Rentals
      </footer>
      <a className="chat" href={wa("Hi! I'm interested in your car rental services.")} target="_blank" rel="noopener">WhatsApp us</a>
    </>
  );
}
