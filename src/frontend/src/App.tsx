import { useCallback, useEffect, useRef } from "react";

const PHOTO_1 =
  "/assets/uploads/00056120-photo-2024-06-16-17-36-25-019d2611-e841-74db-9527-0fe6a8d9a38c-1.jpg";
const PHOTO_2 =
  "/assets/uploads/00056123-photo-2024-06-16-17-36-26-019d2611-ea26-775c-b585-e53e2dac3434-2.jpg";
const PHOTO_3 =
  "/assets/uploads/00056118-photo-2024-06-16-17-36-24-019d2611-eb7d-7668-89d3-8ce98a8795b8-3.jpg";
const PHOTO_4 =
  "/assets/uploads/00063991-photo-2024-07-15-01-32-46-019d2611-ee47-7060-975d-bd496925d9e1-4.jpg";
const PHOTO_5 =
  "/assets/uploads/00056122-photo-2024-06-16-17-36-26-019d2611-efe5-703d-8663-e9644c0ec701-5.jpg";
const PHOTO_6 =
  "/assets/uploads/00056121-photo-2024-06-16-17-36-25-019d2611-f116-7389-9d3f-1c6c02f70c02-6.jpg";
const PHOTO_7 =
  "/assets/uploads/00100015-photo-2025-04-13-22-38-32-019d2611-f159-74ef-a278-b854966d55a9-7.jpg";
const PHOTO_8 =
  "/assets/uploads/00100015-photo-2025-04-13-22-38-32-019d261f-1adb-7407-ab7c-3d26b3e5ee47-1.jpg";

const reasons = [
  { num: "01", text: "The way you laugh without holding back." },
  { num: "02", text: "How you make even silence feel warm." },
  { num: "03", text: "Your quiet strength." },
  { num: "04", text: "The way you protect the people you love." },
  {
    num: "05",
    text: "Your ambition — it’s attractive in ways you don’t even realize.",
  },
  { num: "06", text: "How you act strong but still melt when I hold you." },
  { num: "07", text: "The way you say my name." },
  { num: "08", text: "Because you are you. And that is rare." },
];

const memories = [
  {
    id: "m1",
    photo: PHOTO_4,
    caption: "Before I knew you. When the world was just beginning.",
    alt: "Together",
    idx: 0,
  },
  {
    id: "m2",
    photo: PHOTO_1,
    caption: "Tiny, already so full of life.",
    alt: "A memory",
    idx: 1,
  },
  {
    id: "m3",
    photo: PHOTO_5,
    caption: "This little boy had no idea how loved he would be.",
    alt: "A memory",
    idx: 2,
  },
  {
    id: "m4",
    photo: PHOTO_6,
    caption: "Look at him. Already with the whole world in his eyes.",
    alt: "A memory",
    idx: 3,
  },
  {
    id: "m5",
    photo: PHOTO_2,
    caption: "The beginning of everything.",
    alt: "A memory",
    idx: 4,
  },
];

const aboutPhotos = [
  { id: "a1", src: PHOTO_7 },
  { id: "a2", src: PHOTO_8 },
];

export default function App() {
  const heroPhotoRef = useRef<HTMLImageElement>(null);

  const setupFadeIn = useCallback(() => {
    const timer = setTimeout(() => {
      if (heroPhotoRef.current) {
        heroPhotoRef.current.classList.add("visible");
      }
    }, 300);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" },
    );

    for (const el of document.querySelectorAll(".fade-in")) {
      observer.observe(el);
    }

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const cleanup = setupFadeIn();
    return cleanup;
  }, [setupFadeIn]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      style={{
        backgroundColor: "#F3F1EC",
        color: "#111111",
        fontFamily: "'Cormorant Garamond', Georgia, serif",
      }}
    >
      {/* Navigation */}
      <nav
        data-ocid="nav.panel"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          backgroundColor: "#F3F1EC",
          borderBottom: "1px solid #BDB8AE",
          padding: "18px 24px",
        }}
      >
        <div
          style={{
            maxWidth: "900px",
            margin: "0 auto",
            display: "flex",
            justifyContent: "center",
            gap: "clamp(12px, 3vw, 40px)",
            flexWrap: "wrap",
          }}
        >
          {[
            { label: "HOME", id: "home" },
            { label: "LETTER", id: "letter" },
            { label: "REASONS", id: "reasons" },
            { label: "MEMORIES", id: "memories" },
            { label: "ABOUT HIM", id: "about" },
            { label: "A SECRET", id: "secret" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              data-ocid={`nav.${item.id}.link`}
              onClick={() => scrollTo(item.id)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "12px",
                fontWeight: 500,
                letterSpacing: "0.18em",
                color: "#111111",
                textTransform: "uppercase",
                padding: "4px 0",
                opacity: 0.75,
                transition: "opacity 0.3s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.opacity = "1";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.opacity = "0.75";
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Main content column */}
      <main style={{ maxWidth: "900px", margin: "0 auto", padding: "0 32px" }}>
        {/* ─── HOME ─── */}
        <section
          id="home"
          style={{
            paddingTop: "120px",
            paddingBottom: "120px",
            textAlign: "center",
          }}
        >
          <div className="fade-in">
            <h1
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "clamp(28px, 5vw, 58px)",
                fontWeight: 300,
                lineHeight: 1.35,
                letterSpacing: "-0.01em",
                color: "#111111",
                maxWidth: "760px",
                margin: "0 auto 48px",
              }}
            >
              The celebration of the miracle of your birth.
              <br />
              <span style={{ fontStyle: "italic", fontWeight: 300 }}>
                The anniversary of the day this world went from being a world
                without Dhruv Bordia
              </span>
              <br />
              to a world with Dhruv Bordia.
            </h1>

            <div
              style={{
                borderTop: "1px solid #BDB8AE",
                width: "60px",
                margin: "48px auto",
              }}
            />

            <p
              style={{
                fontSize: "20px",
                fontWeight: 300,
                lineHeight: 2,
                color: "#111111",
                marginBottom: "6px",
              }}
            >
              You are loved.
            </p>
            <p
              style={{
                fontSize: "20px",
                fontWeight: 300,
                lineHeight: 2,
                color: "#111111",
                marginBottom: "32px",
              }}
            >
              More than you know.
            </p>
            <p
              style={{
                fontSize: "22px",
                fontStyle: "italic",
                fontWeight: 400,
                color: "#111111",
                marginBottom: "64px",
              }}
            >
              Happy Birthday, my love.
            </p>

            <p
              style={{
                fontSize: "11px",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#BDB8AE",
                marginBottom: "72px",
              }}
            >
              This space is only yours.
            </p>
          </div>

          <img
            ref={heroPhotoRef}
            src={PHOTO_8}
            alt="Dhruv Bordia"
            className="hero-photo"
            style={{
              width: "100%",
              maxWidth: "420px",
              margin: "0 auto",
              display: "block",
              filter: "grayscale(100%)",
            }}
          />
        </section>

        <div style={{ borderTop: "1px solid #BDB8AE", margin: "0" }} />

        {/* ─── LETTER ─── */}
        <section
          id="letter"
          style={{ paddingTop: "100px", paddingBottom: "100px" }}
        >
          <div
            className="fade-in"
            style={{ textAlign: "center", marginBottom: "64px" }}
          >
            <h2 style={sectionTitleStyle}>A Letter For You.</h2>
          </div>

          <div
            className="fade-in"
            style={{
              maxWidth: "580px",
              margin: "0 auto",
              fontSize: "18px",
              fontWeight: 300,
              lineHeight: 2,
              color: "#111111",
            }}
          >
            <p style={{ marginBottom: "32px" }}>My love,</p>
            <p style={{ marginBottom: "32px" }}>
              I kept wondering what to write for your birthday.
              <br />
              How do you put into words what feels like home?
            </p>
            <p style={{ marginBottom: "32px" }}>
              Having you in my life is not something I take lightly.
              <br />
              You are not just someone I love — you are the person I feel safest
              with.
            </p>
            <p style={{ marginBottom: "8px" }}>
              I love the quiet versions of you.
            </p>
            <p style={{ marginBottom: "8px" }}>The tired ones.</p>
            <p style={{ marginBottom: "8px" }}>The overthinking ones.</p>
            <p style={{ marginBottom: "32px" }}>
              The ambitious, unstoppable ones.
            </p>
            <p style={{ marginBottom: "32px" }}>Every version.</p>
            <p style={{ marginBottom: "8px" }}>
              You are more than I knew to ask for.
            </p>
            <p style={{ marginBottom: "32px" }}>More than I imagined.</p>
            <p style={{ marginBottom: "8px" }}>Thank you for existing.</p>
            <p style={{ marginBottom: "32px" }}>Thank you for choosing me.</p>
            <p style={{ fontStyle: "italic", fontSize: "20px" }}>
              Happy Birthday, my heart.
            </p>
          </div>

          <div
            className="fade-in"
            style={{ textAlign: "center", marginTop: "80px" }}
          >
            <img
              src={PHOTO_3}
              alt="Dhruv as a child"
              style={{
                width: "100%",
                maxWidth: "360px",
                margin: "0 auto",
                display: "block",
                filter: "grayscale(100%)",
              }}
            />
            <p
              style={{
                marginTop: "20px",
                fontSize: "14px",
                fontStyle: "italic",
                color: "#BDB8AE",
                letterSpacing: "0.04em",
              }}
            >
              &ldquo;Look at you. Becoming everything you were meant to
              be.&rdquo;
            </p>
          </div>
        </section>

        <div style={{ borderTop: "1px solid #BDB8AE", margin: "0" }} />

        {/* ─── REASONS ─── */}
        <section
          id="reasons"
          style={{ paddingTop: "100px", paddingBottom: "100px" }}
        >
          <div
            className="fade-in"
            style={{ textAlign: "center", marginBottom: "72px" }}
          >
            <h2 style={sectionTitleStyle}>Why I Love You.</h2>
          </div>

          <div style={{ maxWidth: "600px", margin: "0 auto" }}>
            {reasons.map((r, i) => (
              <div
                key={r.num}
                className="fade-in"
                style={{
                  borderTop: "1px solid #BDB8AE",
                  padding: "36px 0",
                  display: "flex",
                  gap: "32px",
                  alignItems: "flex-start",
                  transitionDelay: `${i * 0.08}s`,
                }}
              >
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: "13px",
                    letterSpacing: "0.16em",
                    color: "#BDB8AE",
                    fontWeight: 400,
                    minWidth: "28px",
                    paddingTop: "4px",
                  }}
                >
                  {r.num}
                </span>
                <p
                  style={{
                    fontSize: "20px",
                    fontWeight: 300,
                    lineHeight: 1.7,
                    color: "#111111",
                    margin: 0,
                  }}
                >
                  {r.text}
                </p>
              </div>
            ))}
            <div style={{ borderTop: "1px solid #BDB8AE" }} />
          </div>
        </section>

        <div style={{ borderTop: "1px solid #BDB8AE", margin: "0" }} />

        {/* ─── MEMORIES ─── */}
        <section
          id="memories"
          style={{ paddingTop: "100px", paddingBottom: "100px" }}
        >
          <div
            className="fade-in"
            style={{ textAlign: "center", marginBottom: "16px" }}
          >
            <h2 style={sectionTitleStyle}>Us.</h2>
          </div>
          <div
            className="fade-in"
            style={{ textAlign: "center", marginBottom: "80px" }}
          >
            <p
              style={{
                fontSize: "15px",
                fontStyle: "italic",
                color: "#BDB8AE",
                letterSpacing: "0.04em",
              }}
            >
              A collection of moments that feel like forever.
            </p>
          </div>

          <div
            style={{ display: "flex", flexDirection: "column", gap: "80px" }}
          >
            {memories.map((m) => (
              <div
                key={m.id}
                className="fade-in"
                style={{
                  display: "flex",
                  flexDirection: m.idx % 2 === 0 ? "row" : "row-reverse",
                  alignItems: "center",
                  gap: "48px",
                  transitionDelay: `${m.idx * 0.1}s`,
                  flexWrap: "wrap",
                }}
              >
                <img
                  src={m.photo}
                  alt={m.alt}
                  style={{
                    flex: "0 0 auto",
                    width: "clamp(180px, 40%, 320px)",
                    filter: "grayscale(100%)",
                    display: "block",
                  }}
                />
                <p
                  style={{
                    flex: 1,
                    minWidth: "160px",
                    fontSize: "20px",
                    fontStyle: "italic",
                    fontWeight: 300,
                    lineHeight: 1.8,
                    color: "#111111",
                    textAlign: m.idx % 2 === 0 ? "left" : "right",
                  }}
                >
                  &ldquo;{m.caption}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </section>

        <div style={{ borderTop: "1px solid #BDB8AE", margin: "0" }} />

        {/* ─── ABOUT HIM ─── */}
        <section
          id="about"
          style={{ paddingTop: "100px", paddingBottom: "100px" }}
        >
          <div
            className="fade-in"
            style={{ textAlign: "center", marginBottom: "64px" }}
          >
            <h2 style={sectionTitleStyle}>The Man You Are.</h2>
          </div>

          <div
            className="fade-in"
            style={{
              maxWidth: "580px",
              margin: "0 auto 80px",
              fontSize: "18px",
              fontWeight: 300,
              lineHeight: 2,
              color: "#111111",
            }}
          >
            <p style={{ marginBottom: "32px" }}>
              There are people who enter your life loudly.
              <br />
              And then there are people who quietly change everything.
            </p>
            <p style={{ marginBottom: "8px" }}>
              You are the kind of man who doesn’t need to prove his strength —
              it just exists.
            </p>
            <p style={{ marginBottom: "8px" }}>
              You are kind in ways that go unnoticed.
            </p>
            <p style={{ marginBottom: "8px" }}>
              Ambitious in ways that inspire me.
            </p>
            <p style={{ marginBottom: "32px" }}>
              Soft in ways only I get to see.
            </p>
            <p style={{ marginBottom: "8px" }}>You are rare.</p>
            <p>And this world is better because you are in it.</p>
          </div>

          <div
            className="fade-in"
            style={{
              display: "flex",
              gap: "32px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            {aboutPhotos.map((p) => (
              <img
                key={p.id}
                src={p.src}
                alt="Dhruv"
                style={{
                  width: "clamp(160px, 38%, 300px)",
                  filter: "grayscale(100%)",
                  display: "block",
                }}
              />
            ))}
          </div>
        </section>

        <div style={{ borderTop: "1px solid #BDB8AE", margin: "0" }} />

        {/* ─── A SECRET ─── */}
        <section
          id="secret"
          style={{ paddingTop: "100px", paddingBottom: "120px" }}
        >
          <div
            className="fade-in"
            style={{ textAlign: "center", marginBottom: "64px" }}
          >
            <h2 style={sectionTitleStyle}>For Your Eyes Only.</h2>
          </div>

          <div
            className="fade-in"
            style={{
              maxWidth: "520px",
              margin: "0 auto",
              fontSize: "18px",
              fontWeight: 300,
              lineHeight: 2.1,
              color: "#111111",
              textAlign: "center",
            }}
          >
            <p style={{ marginBottom: "32px" }}>
              If you’re reading this alone…
            </p>
            <p style={{ marginBottom: "32px" }}>
              I need you to know something.
            </p>
            <p style={{ marginBottom: "8px" }}>
              No matter where life takes us,
            </p>
            <p style={{ marginBottom: "8px" }}>
              no matter how big your dreams get,
            </p>
            <p style={{ marginBottom: "32px" }}>
              no matter how much you grow —
            </p>
            <p
              style={{
                marginBottom: "32px",
                fontSize: "22px",
                fontWeight: 400,
              }}
            >
              I am proud of you.
            </p>
            <p style={{ marginBottom: "8px" }}>And I will always choose you.</p>
            <p
              style={{
                marginBottom: "72px",
                fontSize: "22px",
                fontStyle: "italic",
                fontWeight: 400,
              }}
            >
              Always.
            </p>

            <div
              style={{
                borderTop: "1px solid #BDB8AE",
                width: "40px",
                margin: "0 auto 40px",
              }}
            />

            <p
              style={{
                fontSize: "13px",
                fontStyle: "italic",
                color: "#BDB8AE",
                letterSpacing: "0.04em",
              }}
            >
              Come here. I owe you a birthday kiss.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        style={{
          borderTop: "1px solid #BDB8AE",
          padding: "48px 32px",
          textAlign: "center",
          backgroundColor: "#F3F1EC",
        }}
      >
        <p
          style={{
            fontSize: "12px",
            letterSpacing: "0.1em",
            color: "#BDB8AE",
            lineHeight: 2,
            fontFamily: "'Cormorant Garamond', Georgia, serif",
          }}
        >
          © 2026
          <br />
          Made quietly. Only for Dhruv.
        </p>
      </footer>
    </div>
  );
}

const sectionTitleStyle: React.CSSProperties = {
  fontFamily: "'Cormorant Garamond', Georgia, serif",
  fontSize: "clamp(32px, 4vw, 48px)",
  fontWeight: 300,
  letterSpacing: "0.04em",
  color: "#111111",
  margin: 0,
};
