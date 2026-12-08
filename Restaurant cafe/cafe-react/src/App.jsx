import { useState } from "react";
import C from "./config.json";

const LABELS = ["Morning bakes", "Pour-over bar", "Corner table", "Brunch plate", "Latte art", "The patio"];
const wa = (text) => `https://wa.me/${C.phone}?text=${encodeURIComponent(text)}`;

export default function App() {
  const cats = Object.keys(C.menu);
  const [cat, setCat] = useState(cats[0]);
  const [form, setForm] = useState({ n: "", d: "", g: "2 guests" });
  const [sent, setSent] = useState(false);
  const q = encodeURIComponent(C.mapQuery);

  const book = (e) => {
    e.preventDefault();
    window.open(
      wa(`Hi, I’d like to book a table at ${C.name}. Name: ${form.n}, date: ${form.d}, ${form.g}.`),
      "_blank",
      "noopener"
    );
    setSent(true);
  };

  return (
    <>
      <div className="wrap">
        <header>
          <a className="logo" href="#top">{C.name}</a>
          <nav>
            <a href="#menu">Menu</a>
            <a href="#visit">Visit</a>
            <a href="#book">Book a table</a>
          </nav>
        </header>

        <main id="top" className="hero">
          <div>
            <h1>Slow coffee. Fresh bakes. Sit a while.</h1>
            <p>Single-origin filter coffee, bread out of the oven by 8 a.m., and a corner table with your name on it.</p>
            <a className="btn" href="#book">Book a table</a>
            <a className="btn alt" href={wa(`Hi! I’d like to order from ${C.name}.`)} target="_blank" rel="noopener noreferrer">
              Order on WhatsApp
            </a>
          </div>
          <aside className="board" aria-label="Today’s specials">
            <h2>Today’s board</h2>
            <small>Gone when it’s gone</small>
            <ul>
              {C.specials.map(([name, price]) => (
                <li key={name}><span>{name}</span><strong>{price}</strong></li>
              ))}
            </ul>
          </aside>
        </main>

        <section id="menu">
          <h2 className="t">Menu</h2>
          <div className="tabs" role="tablist">
            {cats.map((c) => (
              <button key={c} type="button" role="tab" className="tab" aria-selected={c === cat} onClick={() => setCat(c)}>
                {c}
              </button>
            ))}
          </div>
          <div className="items" role="tabpanel">
            {C.menu[cat].map(([name, desc, price, tag]) => (
              <div className="item" key={name}>
                <div className="r"><span>{name}</span><span>{price}</span></div>
                <p>{desc}</p>
                {tag && <span className="tag">{tag}</span>}
              </div>
            ))}
          </div>
        </section>

        <section id="gallery">
          <h2 className="t">Inside the café</h2>
          <div className="gal">
            {LABELS.map((l, i) => (
              <figure key={l}>
                {C.gallery[i] ? <img src={C.gallery[i]} alt={l} loading="lazy" /> : l}
              </figure>
            ))}
          </div>
        </section>
      </div>

      <section className="info" id="visit">
        <div className="wrap grid">
          <div>
            <h3>Find us</h3>
            <p>{C.address}</p>
            <p><a href={`tel:+${C.phone}`}>+{C.phone}</a></p>
          </div>
          <div>
            <h3>Opening hours</h3>
            <table><tbody>
              {C.hours.map(([d, h]) => (<tr key={d}><td>{d}</td><td>{h}</td></tr>))}
            </tbody></table>
          </div>
          <div id="book">
            <h3>Book a table</h3>
            <form onSubmit={book}>
              <input placeholder="Your name" required aria-label="Your name" value={form.n} onChange={(e) => setForm({ ...form, n: e.target.value })} />
              <input type="date" required aria-label="Date" value={form.d} onChange={(e) => setForm({ ...form, d: e.target.value })} />
              <select aria-label="Guests" value={form.g} onChange={(e) => setForm({ ...form, g: e.target.value })}>
                <option>2 guests</option><option>3 guests</option><option>4 guests</option><option>5–8 guests</option>
              </select>
              <button className="btn" type="submit">Request booking</button>
              <div id="ok" role="status">{sent ? "Opening WhatsApp to confirm…" : ""}</div>
            </form>
          </div>
          <div className="map">
            <iframe title="Map" loading="lazy" src={`https://maps.google.com/maps?q=${q}&output=embed`} />
            <a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
          </div>
        </div>
      </section>

      <div className="wrap">
        <footer>© {new Date().getFullYear()} {C.name}. Demo site template.</footer>
      </div>
    </>
  );
}
