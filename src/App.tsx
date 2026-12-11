import { useEffect, useRef, useState } from "react";

const palette = {
  plum: "#5c3b50",
  terracotta: "#bd705b",
  saffron: "#d7a64b",
  lilac: "#c9b9cf",
  sand: "#ead9bd",
  sage: "#49665b",
};

const experiences = [
  {
    id: "yin-yoga",
    number: "01",
    category: "Movement · Breath · Voice",
    title: "Yin Yoga, Breathwork, Chanting & Humming",
    description:
      "A combined experience bringing together yin yoga, guided breathwork and vocal practices.",
    image:
      "https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=1400&q=88",
    color: palette.terracotta,
    layout: "mosaic-tall",
  },
  {
    id: "sound-meditation",
    number: "02",
    category: "Sound · Energy",
    title: "Reiki-Infused Sound Meditation",
    description: "A sound meditation experience held alongside Reiki energy work.",
    image:
      "https://images.unsplash.com/photo-1591343395082-e120087004b4?auto=format&fit=crop&w=1400&q=88",
    color: palette.plum,
    layout: "mosaic-wide",
  },
  {
    id: "access-processes",
    number: "03",
    category: "Touch · Body",
    title: "Access Bars, Facelift & Body Processes",
    description: "A selection of the touch-based Access Bars, Facelift and Body Processes.",
    image:
      "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1200&q=88",
    color: palette.sage,
    layout: "mosaic-compact",
  },
  {
    id: "vision-boards",
    number: "04",
    category: "Intention · Reflection",
    title: "Vision Boards & Affirmation Coaching",
    description:
      "A guided experience centred on vision boards, affirmations and personal reflection.",
    image:
      "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=1200&q=88",
    color: palette.saffron,
    layout: "mosaic-compact mosaic-light",
  },
  {
    id: "hooponopono",
    number: "05",
    category: "Forgiveness · Reflection",
    title: "Ho'oponopono & Forgiveness",
    description: "A reflective experience focused on Ho'oponopono and the theme of forgiveness.",
    image:
      "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1400&q=88",
    color: palette.lilac,
    layout: "mosaic-wide mosaic-light",
  },
  {
    id: "reiki-learning",
    number: "06",
    category: "Learning · Self-Practice",
    title: "Reiki Self-Healing, Levels 1 & 2",
    description: "Two listed levels dedicated to learning Reiki as a self-healing practice.",
    image:
      "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1200&q=88",
    color: palette.plum,
    layout: "mosaic-compact",
  },
  {
    id: "mindfulness",
    number: "07",
    category: "Mindfulness · Awareness",
    title: "Mindfulness & Self-Awareness",
    description: "An experience centred on mindfulness, personal observation and self-awareness.",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1400&q=88",
    color: palette.sage,
    layout: "mosaic-tall",
  },
];

const organisations = [
  {
    number: "01",
    title: "Corporate Teams",
    text: "Pneumaa experiences can be curated for workplace groups and team settings.",
    color: palette.lilac,
  },
  {
    number: "02",
    title: "Hospitality Professionals",
    text: "Wellness experiences created in conversation with hospitality teams.",
    color: palette.saffron,
  },
  {
    number: "03",
    title: "Hospitals & Caregivers",
    text: "A pathway for hospitals, caregivers and care-focused professional groups.",
    color: palette.terracotta,
  },
];

function Mark({ light = false }: { light?: boolean }) {
  return (
    <a className={`mark ${light ? "mark-light" : ""}`} href="#home" aria-label="Pneumaa home">
      <svg viewBox="0 0 54 54" aria-hidden="true">
        <path d="M27 48V17M27 31C17 29 13 23 14 15c8 1 13 7 13 16ZM27 39c9-2 14-8 13-17-8 2-13 8-13 17Z" />
        <circle cx="27" cy="10" r="4.2" />
      </svg>
      <span>
        <b>PNEUMAA</b>
        <small>WELLNESS STUDIO</small>
      </span>
    </a>
  );
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg className={diagonal ? "arrow diagonal" : "arrow"} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

function Label({ children, light = false }: { children: string; light?: boolean }) {
  return <p className={`label ${light ? "label-light" : ""}`}>{children}</p>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedExperience, setSelectedExperience] = useState<(typeof experiences)[number] | null>(
    null,
  );
  const [submitted, setSubmitted] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef(0);

  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedExperience(null);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  const showPrevious = () => setActiveSlide((current) => Math.max(0, current - 1));
  const showNext = () => setActiveSlide((current) => Math.min(experiences.length - 1, current + 1));

  const finishDrag = () => {
    if (!isDragging) return;
    if (dragOffset < -70) showNext();
    if (dragOffset > 70) showPrevious();
    setDragOffset(0);
    setIsDragging(false);
  };

  return (
    <main id="home">
      <nav className="nav-shell" aria-label="Main navigation">
        <Mark />
        <div className={`nav-links ${menuOpen ? "visible" : ""}`}>
          <a href="#about" onClick={() => setMenuOpen(false)}>
            Our approach
          </a>
          <a href="#experiences" onClick={() => setMenuOpen(false)}>
            Experiences
          </a>
          <a href="#facilitators" onClick={() => setMenuOpen(false)}>
            Facilitators
          </a>
          <a href="#organisations" onClick={() => setMenuOpen(false)}>
            Organisations
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Connect
          </a>
        </div>
        <a className="nav-action" href="#contact">
          Enquire <Arrow />
        </a>
        <button
          className="menu-control"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </nav>

      <header className="hero">
        <div className="hero-color">
          <div className="hero-orbit" aria-hidden="true">
            <span />
            <i />
          </div>
          <Label light>Sound · Movement · Energy · Reflection</Label>
          <div className="hero-heading">
            <p>A personal space curated to</p>
            <h1>
              Relax <em>&</em>
              <br />
              Rise.
            </h1>
          </div>
          <p className="hero-subtitle">Where sound, stillness, breath and intention meet.</p>
          <div className="hero-actions">
            <a className="button button-saffron" href="#experiences">
              Explore experiences <Arrow />
            </a>
            <a className="underlined-link light-link" href="#contact">
              Curate your session <Arrow />
            </a>
          </div>
        </div>
        <div className="hero-image">
          <img src={`${import.meta.env.BASE_URL}images/pneumaa-hero.png`} alt="A conceptual candlelit meditation scene" />
          <p>Conceptual wellness imagery</p>
        </div>
        <div className="hero-lilac" aria-hidden="true">
          <span>WELCOME IN</span>
          <i />
        </div>
      </header>

      <section className="about" id="about">
        <div className="about-opening">
          <div className="about-title">
            <Label>01 — About Pneumaa</Label>
            <h2>
              Wellness without
              <br />
              <em>performance.</em>
            </h2>
          </div>
          <div className="about-copy">
            <p className="about-lead">
              Pneumaa is a place to slow down, listen inward and reconnect with yourself.
            </p>
            <p>
              Its experiences bring together sound, movement, breathwork, energy work, mindfulness
              and personal reflection. Each pathway offers a different way to pause—without asking
              you to arrive as anyone other than yourself.
            </p>
            <a className="underlined-link" href="#experiences">
              Explore the experiences <Arrow />
            </a>
          </div>
        </div>
        <div className="about-story">
          <figure className="about-visual about-visual-main">
            <img
              src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=88"
              alt="Conceptual detail of a quiet reflective ritual"
            />
            <figcaption>Conceptual imagery</figcaption>
          </figure>
          <div className="about-colour-panel">
            <span>Relax & Rise.</span>
            <p>
              A welcoming, non-intimidating space shaped around presence rather than performance.
            </p>
            <div aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
          </div>
          <figure className="about-visual about-visual-secondary">
            <img
              src="https://images.unsplash.com/photo-1591343395082-e120087004b4?auto=format&fit=crop&w=900&q=88"
              alt="Conceptual detail of a sound-based wellness practice"
            />
            <figcaption>Conceptual imagery</figcaption>
          </figure>
        </div>
        <div className="about-values">
          {[
            ["Release", "Room to pause and let go."],
            ["Rejuvenate", "Time given back to yourself."],
            ["Reconnect", "Attention returned to what matters."],
          ].map(([title, text], index) => (
            <div key={title}>
              <span>0{index + 1}</span>
              <strong>{title}</strong>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="experiences" id="experiences">
        <div className="experiences-intro">
          <div>
            <Label>02 — Seven ways to experience Pneumaa</Label>
            <h2>
              Follow your
              <br />
              <em>curiosity.</em>
            </h2>
          </div>
          <p>
            Every offering has its own rhythm and focus. Explore the complete collection, then begin
            a conversation about what feels right for you.
          </p>
        </div>

        <div
          className="experience-carousel"
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") showPrevious();
            if (event.key === "ArrowRight") showNext();
          }}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Pneumaa wellness experiences"
        >
          <div className="carousel-toolbar">
            <div className="slide-count" aria-live="polite">
              <strong>{String(activeSlide + 1).padStart(2, "0")}</strong>
              <span>/ {String(experiences.length).padStart(2, "0")}</span>
            </div>
            <div className="carousel-progress" aria-hidden="true">
              <span style={{ width: `${((activeSlide + 1) / experiences.length) * 100}%` }} />
            </div>
            <div className="carousel-controls">
              <button
                type="button"
                onClick={showPrevious}
                disabled={activeSlide === 0}
                aria-label="Previous experience"
              >
                <Arrow />
              </button>
              <button
                type="button"
                onClick={showNext}
                disabled={activeSlide === experiences.length - 1}
                aria-label="Next experience"
              >
                <Arrow />
              </button>
            </div>
          </div>
          <div
            className={`carousel-viewport ${isDragging ? "dragging" : ""}`}
            onPointerDown={(event) => {
              dragStart.current = event.clientX;
              setIsDragging(true);
              event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerMove={(event) => {
              if (isDragging) setDragOffset(event.clientX - dragStart.current);
            }}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
          >
            <div
              className="carousel-track"
              style={{
                transform: `translateX(calc(-${activeSlide * 100}% + ${dragOffset}px))`,
              }}
            >
              {experiences.map((experience, index) => (
                <article
                  className="experience-slide"
                  key={experience.id}
                  aria-hidden={index !== activeSlide}
                  style={{ "--slide-color": experience.color } as React.CSSProperties}
                >
                  <div className="slide-photograph">
                    <img
                      src={experience.image}
                      alt={`Conceptual imagery for ${experience.title}`}
                    />
                    <span>Conceptual imagery</span>
                    <strong>{experience.number}</strong>
                  </div>
                  <div className="slide-copy">
                    <small>{experience.category}</small>
                    <h3>{experience.title}</h3>
                    <p>{experience.description}</p>
                    <button
                      type="button"
                      tabIndex={index === activeSlide ? 0 : -1}
                      onClick={() => setSelectedExperience(experience)}
                    >
                      Explore experience <Arrow />
                    </button>
                    <span className="slide-index" aria-hidden="true">
                      {experience.number}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <p className="drag-instruction">Drag or swipe to explore · Use arrow keys to navigate</p>
        </div>
        <p className="imagery-note">
          All photography in this collection is conceptual and does not depict Pneumaa events,
          premises or facilitators.
        </p>
      </section>

      <section className="facilitators" id="facilitators">
        <div className="facilitators-heading">
          <Label light>03 — Meet the facilitators</Label>
          <h2>
            The human presence
            <br />
            <em>behind Pneumaa.</em>
          </h2>
          <p>
            Pneumaa’s experiences are facilitated by Meena Bagri and Kinnari Samrani. Their verified
            biographies, roles and individual areas of facilitation have not been provided, so this
            presentation intentionally does not invent them.
          </p>
        </div>
        <div className="profile-grid">
          {[
            { initials: "MB", first: "Meena", last: "Bagri", tone: "terracotta" },
            { initials: "KS", first: "Kinnari", last: "Samrani", tone: "lilac" },
          ].map((person, index) => (
            <article className={`profile profile-${person.tone}`} key={person.initials}>
              <div className="profile-art" aria-hidden="true">
                <span>{person.initials}</span>
                <svg viewBox="0 0 180 180">
                  <circle cx="90" cy="90" r="64" />
                  <circle cx="90" cy="90" r="36" />
                  <path d="M90 5v170M5 90h170M30 30l120 120M150 30 30 150" />
                </svg>
              </div>
              <div className="profile-copy">
                <span>Pneumaa facilitator · 0{index + 1}</span>
                <h3>
                  {person.first} <em>{person.last}</em>
                </h3>
                <p>
                  Part of the facilitation team behind Pneumaa’s programme of sound, movement,
                  energy work, mindfulness and reflection.
                </p>
                <a href="#contact">
                  Enquire with Pneumaa <Arrow />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="organisations" id="organisations">
        <div className="org-lead">
          <Label light>04 — For organisations</Label>
          <h2>
            Wellbeing,
            <br />
            <em>made relevant.</em>
          </h2>
          <p>
            Pneumaa works with three kinds of professional communities. Programmes can be discussed
            around the audience, setting and experiences of interest.
          </p>
          <a className="button button-plum" href="#contact">
            Discuss a programme <Arrow />
          </a>
        </div>
        <div className="org-audiences">
          {organisations.map((organisation) => (
            <article
              key={organisation.title}
              style={{ "--audience-color": organisation.color } as React.CSSProperties}
            >
              <span>{organisation.number}</span>
              <div>
                <h3>{organisation.title}</h3>
                <p>{organisation.text}</p>
              </div>
              <a href="#contact" aria-label={`Enquire about ${organisation.title}`}>
                <Arrow diagonal />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-intro">
          <Label>05 — Begin here</Label>
          <h2>
            Let’s find your
            <br />
            <em>way in.</em>
          </h2>
          <p>
            Tell us which experience has your attention—or simply share what brings you here. You do
            not need to have it all figured out before you enquire.
          </p>
          <div className="whatsapp" aria-label="WhatsApp contact is not yet connected">
            <span>W</span>
            <div>
              <small>Message the studio</small>
              <strong>Connect on WhatsApp</strong>
            </div>
            <span className="pending-contact">Pending verified number</span>
          </div>
          <small className="integration-note">
            Add Pneumaa’s verified WhatsApp number to activate this channel.
          </small>
        </div>

        <form
          className="contact-form"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
          }}
        >
          <div className="form-title">
            <strong>Share a little with us</strong>
            <span>Required fields</span>
          </div>
          <div className="two-fields">
            <label>
              <span>Name</span>
              <input required name="name" type="text" placeholder="Your name" />
            </label>
            <label>
              <span>Email</span>
              <input required name="email" type="email" placeholder="you@example.com" />
            </label>
          </div>
          <label>
            <span>Experience of interest</span>
            <select required name="experience" defaultValue="">
              <option disabled value="">
                Choose an experience
              </option>
              {experiences.map((experience) => (
                <option key={experience.id}>{experience.title}</option>
              ))}
              <option>Organisation programme</option>
              <option>I’m not sure yet</option>
            </select>
          </label>
          <label>
            <span>Message</span>
            <textarea
              required
              name="message"
              placeholder="What would you like to explore with Pneumaa?"
            />
          </label>
          <button className="form-submit" type="submit">
            {submitted ? "Thank you — your enquiry is ready" : "Send enquiry"} <Arrow />
          </button>
        </form>
      </section>

      <footer>
        <div className="footer-top">
          <Mark light />
          <p>Release · Rejuvenate · Reconnect</p>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            Instagram ↗
          </a>
        </div>
        <div className="footer-middle">
          <strong>Relax & Rise.</strong>
          <div>
            <a href="#about">Our approach</a>
            <a href="#experiences">Experiences</a>
            <a href="#facilitators">Facilitators</a>
            <a href="#organisations">Organisations</a>
            <a href="#contact">Connect</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Pneumaa Wellness Studio</span>
          <span>Conceptual imagery is labelled throughout</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>

      {selectedExperience && (
        <div
          className="experience-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="experience-modal-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedExperience(null);
          }}
        >
          <div className="modal-card">
            <button
              className="modal-close"
              type="button"
              onClick={() => setSelectedExperience(null)}
              aria-label="Close experience details"
            >
              Close ×
            </button>
            <div className="modal-image">
              <img
                src={selectedExperience.image}
                alt={`Conceptual imagery for ${selectedExperience.title}`}
              />
              <small>Conceptual imagery</small>
            </div>
            <div className="modal-copy">
              <span>
                {selectedExperience.number} · {selectedExperience.category}
              </span>
              <h2 id="experience-modal-title">{selectedExperience.title}</h2>
              <p>{selectedExperience.description}</p>
              <p className="modal-note">
                Pneumaa can share verified session format, availability and practical details when
                you enquire.
              </p>
              <a
                className="button button-plum"
                href="#contact"
                onClick={() => setSelectedExperience(null)}
              >
                Enquire about this experience <Arrow />
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
