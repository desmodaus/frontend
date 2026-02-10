import { useEffect, useMemo, useState } from "react";
import aiOne from "./assets/ai-1.svg";
import aiTwo from "./assets/ai-2.svg";
import aiThree from "./assets/ai-3.svg";

const initialSpin = () => ({
  item: 0,
  time: new Date().toLocaleTimeString("en-US")
});

export default function App() {
  const [items, setItems] = useState([]);
  const [flipped, setFlipped] = useState(() => new Set());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [spinInfo, setSpinInfo] = useState(initialSpin);

  useEffect(() => {
    let isMounted = true;
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await fetch("/api/items");
        if (!response.ok) {
          throw new Error("Не удалось загрузить данные");
        }
        const data = await response.json();
        if (isMounted) {
          setItems(data.items);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Ошибка загрузки");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };
    load();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleTwist = async (id) => {
    setSpinInfo({ item: id, time: new Date().toLocaleTimeString("en-US") });
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });

    try {
      const response = await fetch(`/api/items/${id}/refresh`, {
        method: "POST"
      });
      if (!response.ok) {
        return;
      }
      const data = await response.json();
      setItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, ...data.item } : item))
      );
    } catch (err) {
      // тихо игнорируем обновление, UI уже отреагировал
    }
  };

  const gridItems = useMemo(() => items.slice(0, 6), [items]);

  return (
    <div className="page">
      <header className="hero">
        <div>
          <p className="eyebrow">Twist UI</p>
          <h1>Twistable Interface Elements</h1>
          <p className="lead">
            Hover or click to make elements “twist” and reveal new actions and
            fresh content from the server.
          </p>
          <div className="status">
            <span>Last twist:</span>
            <strong>#{spinInfo.item || "—"}</strong>
            <span>{spinInfo.time}</span>
          </div>
          <div className="hero-tags">
            <span>Neural UI</span>
            <span>Realtime</span>
            <span>3D Motion</span>
          </div>
        </div>
        <div className="hero-card">
          <div className="hero-card__front">
            <h2>Interactive</h2>
            <p>Smooth 3D twists, glow effects, and dynamic content.</p>
            <div className="ai-visual">
              <div className="ai-visual__core" />
              <div className="ai-visual__ring" />
            </div>
          </div>
          <div className="hero-card__back">
            <h3>REST API</h3>
            <p>Each twist updates the data in real time.</p>
            <div className="mini-stats">
              <div>
                <strong>98%</strong>
                <span>freshness</span>
              </div>
              <div>
                <strong>120ms</strong>
                <span>API response</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="gallery">
        <div>
          <h2>AI Gallery</h2>
          <p>Visual placeholder cards with depth and motion.</p>
        </div>
        <div className="gallery-strip">
          <div className="gallery-item">
            <img className="gallery-thumb-img" src={aiOne} alt="AI showcase" />
            <div>
              <strong>Showcase</strong>
              <span>storefront generation</span>
            </div>
          </div>
          <div className="gallery-item">
            <img className="gallery-thumb-img" src={aiTwo} alt="AI overview" />
            <div>
              <strong>Overview</strong>
              <span>content focus</span>
            </div>
          </div>
          <div className="gallery-item">
            <img className="gallery-thumb-img" src={aiThree} alt="AI trends" />
            <div>
              <strong>Trends</strong>
              <span>market signals</span>
            </div>
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <h2>Element Collection</h2>
          <p>Twisting a card triggers a server request.</p>
        </div>

        {loading && <div className="info">Loading elements...</div>}
        {error && <div className="error">{error}</div>}

        <div className="grid">
          {gridItems.map((item) => (
            <button
              key={item.id}
              className={`twist-card ${flipped.has(item.id) ? "is-flipped" : ""}`}
              onClick={() => handleTwist(item.id)}
              onMouseEnter={() => handleTwist(item.id)}
              type="button"
            >
              <div className="twist-card__inner">
                <div className="twist-card__face twist-card__front">
                  <span className="badge">{item.tag}</span>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <div className="card-visual">
                    <img
                      src={aiOne}
                      alt="AI preview"
                      className="card-visual__img"
                    />
                  </div>
                  <span className="cta">Twist →</span>
                </div>
                <div className="twist-card__face twist-card__back">
                  <h3>{item.title}</h3>
                  <p>{item.details}</p>
                  <div className="meta">
                    <span>{item.updated}</span>
                    <span>Priority: {item.priority}</span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="stats">
        <div className="stats-card">
          <h3>AI Insights</h3>
          <p>Model-generated visual cues that speed up decisions.</p>
          <div className="stats-grid">
            <div>
              <strong>24</strong>
              <span>signals/min</span>
            </div>
            <div>
              <strong>6</strong>
              <span>sources</span>
            </div>
            <div>
              <strong>3.2x</strong>
              <span>CTR lift</span>
            </div>
          </div>
        </div>
        <div className="stats-card highlight">
          <h3>Stats Panel</h3>
          <p>A compact overview of today’s key metrics.</p>
          <ul>
            <li>Conversion: 4.8% (+0.7%)</li>
            <li>Orders: 1,284 (+12%)</li>
            <li>Avg. order: $39.10</li>
          </ul>
        </div>
      </section>

      <section className="panel api">
        <div>
          <h2>API Connection</h2>
          <p>
            The server updates data via REST: the list is available at /api/items
            and each twist calls POST /api/items/:id/refresh.
          </p>
        </div>
        <div className="api-card">
          <h3>Events</h3>
          <ul>
            <li>Animation on hover and click</li>
            <li>Glow and 3D depth</li>
            <li>Card updates from the server</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
