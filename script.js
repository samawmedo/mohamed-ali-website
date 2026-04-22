import React, { useEffect, useMemo, useRef, useState } from "https://esm.sh/react@18.3.1";
import { createRoot } from "https://esm.sh/react-dom@18.3.1/client";
import htm from "https://esm.sh/htm@3.1.1";
import { CalendarDays, Camera, Clock3, Heart, MapPin, PauseCircle, PlayCircle } from "https://esm.sh/lucide-react@0.511.0";

const html = htm.bind(React.createElement);
const WEDDING_DATE = "2026-12-24T20:00:00";

const timelineData = [
  {
    title: "Marriage Contract (Katb el-Kitab)",
    date: "Friday, December 18, 2026",
    time: "5:00 PM",
    location: "Al Noor Hall, Cairo",
    mapUrl: "https://maps.google.com/?q=Al+Noor+Hall+Cairo"
  },
  {
    title: "Bride's Henna",
    date: "Monday, December 21, 2026",
    time: "7:30 PM",
    location: "Family Home, Nasr City",
    mapUrl: "https://maps.google.com/?q=Nasr+City+Cairo"
  },
  {
    title: "Groom's Henna",
    date: "Tuesday, December 22, 2026",
    time: "8:00 PM",
    location: "Al Amal Lounge, Heliopolis",
    mapUrl: "https://maps.google.com/?q=Heliopolis+Cairo"
  },
  {
    title: "The Wedding Ceremony",
    date: "Thursday, December 24, 2026",
    time: "8:00 PM",
    location: "Royal Garden Venue, New Cairo",
    mapUrl: "https://maps.google.com/?q=Royal+Garden+Venue+New+Cairo"
  }
];

const galleryImages = [
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1472653431158-6364773b2a56?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80"
];

function getCountdown(targetDate) {
  const total = new Date(targetDate).getTime() - Date.now();
  if (total <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  const days = Math.floor(total / (1000 * 60 * 60 * 24));
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((total / (1000 * 60)) % 60);
  const seconds = Math.floor((total / 1000) % 60);
  return { days, hours, minutes, seconds };
}

function Countdown() {
  const [timeLeft, setTimeLeft] = useState(() => getCountdown(WEDDING_DATE));
  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getCountdown(WEDDING_DATE)), 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds }
  ];

  return html`
    <section className="px-4 py-14" id="countdown">
      <div className="card mx-auto max-w-5xl rounded-3xl border border-wedding-gold/20 p-6 backdrop-blur sm:p-10">
        <p className="text-center font-serif text-2xl text-wedding-gold sm:text-3xl">Countdown to Our Big Day</p>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          ${units.map(
            (unit) => html`
              <div key=${unit.label} className="rounded-2xl border border-wedding-beige bg-wedding-rose p-4 text-center sm:p-5">
                <p className="font-serif text-3xl text-wedding-dark sm:text-4xl">${String(unit.value).padStart(2, "0")}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.22em] text-wedding-gold">${unit.label}</p>
              </div>
            `
          )}
        </div>
      </div>
    </section>
  `;
}

function Timeline() {
  const [active, setActive] = useState(0);
  return html`
    <section className="px-4 py-14" id="timeline">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl">Event Timeline</h2>
          <p className="mt-2 text-sm text-wedding-dark/70">Tap each event to reveal all details</p>
        </div>
        <div className="space-y-4">
          ${timelineData.map(
            (item, index) => html`
              <article
                key=${item.title}
                className=${`overflow-hidden rounded-2xl border transition ${
                  active === index ? "border-wedding-gold bg-white shadow-soft" : "border-wedding-beige bg-wedding-rose/60"
                }`}
              >
                <button onClick=${() => setActive(active === index ? -1 : index)} className="flex w-full items-center justify-between px-5 py-4 text-left">
                  <span className="font-serif text-lg sm:text-xl">${item.title}</span>
                  <span className="text-sm text-wedding-gold">${active === index ? "Hide" : "View"}</span>
                </button>
                ${active === index &&
                html`
                  <div className="grid gap-3 border-t border-wedding-beige px-5 py-4 text-sm sm:grid-cols-3">
                    <p className="flex items-center gap-2"><${CalendarDays} size=${16} /> ${item.date}</p>
                    <p className="flex items-center gap-2"><${Clock3} size=${16} /> ${item.time}</p>
                    <a className="flex items-center gap-2 text-wedding-gold hover:underline" href=${item.mapUrl} target="_blank" rel="noreferrer">
                      <${MapPin} size=${16} /> ${item.location}
                    </a>
                  </div>
                `}
              </article>
            `
          )}
        </div>
      </div>
    </section>
  `;
}

function ZaffahRoute() {
  return html`
    <section className="px-4 py-14" id="zaffah-route">
      <div className="card mx-auto max-w-5xl rounded-3xl border border-wedding-gold/25 p-6 sm:p-8">
        <div className="mb-6 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl">Wedding Procession (Zaffah Route)</h2>
          <p className="mt-2 text-sm text-wedding-dark/70">A stylized sketch of the procession journey</p>
        </div>
        <div className="grid gap-6 md:grid-cols-[1.4fr,1fr]">
          <div className="rounded-2xl border border-wedding-beige bg-wedding-rose p-4">
            <svg viewBox="0 0 620 320" className="h-full w-full">
              <rect x="10" y="10" width="600" height="300" rx="24" fill="#fbf7f1" stroke="#d9c8aa" stroke-width="2" />
              <path d="M80,220 C160,120 220,100 300,160 C360,210 420,210 520,90" fill="none" stroke="#b89458" stroke-width="8" stroke-linecap="round" stroke-dasharray="10 12" />
              <circle cx="80" cy="220" r="9" fill="#b89458" />
              <circle cx="300" cy="160" r="9" fill="#b89458" />
              <circle cx="520" cy="90" r="9" fill="#b89458" />
              <text x="58" y="248" font-size="15" fill="#42362a">Bride's Home</text>
              <text x="258" y="189" font-size="15" fill="#42362a">Main Street</text>
              <text x="470" y="70" font-size="15" fill="#42362a">Wedding Venue</text>
            </svg>
          </div>
          <div className="space-y-3 text-sm">
            <p className="rounded-xl border border-wedding-beige bg-wedding-rose px-4 py-3"><span className="font-semibold">Start:</span> Bride's Home - 7:15 PM</p>
            <p className="rounded-xl border border-wedding-beige bg-wedding-rose px-4 py-3"><span className="font-semibold">Route:</span> Al Yasmeen St. -> Ring Rd. -> Lotus Ave.</p>
            <p className="rounded-xl border border-wedding-beige bg-wedding-rose px-4 py-3"><span className="font-semibold">Arrival:</span> Royal Garden Venue - 8:00 PM</p>
            <a href="https://maps.google.com/?q=Royal+Garden+Venue+New+Cairo" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-wedding-gold hover:underline">
              <${MapPin} size=${16} /> Open full route on Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  `;
}

function Gallery() {
  return html`
    <section className="px-4 py-14" id="gallery">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl">Media Gallery</h2>
          <p className="mt-2 inline-flex items-center gap-2 text-sm text-wedding-dark/70"><${Camera} size=${16} /> Moments before forever</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          ${galleryImages.map(
            (src, idx) => html`
              <figure key=${src} className="overflow-hidden rounded-2xl border border-wedding-beige bg-white shadow-soft">
                <img src=${src} alt=${`Pre-wedding photo ${idx + 1}`} className="h-36 w-full object-cover transition duration-300 hover:scale-105 sm:h-44" loading="lazy" />
              </figure>
            `
          )}
        </div>
      </div>
    </section>
  `;
}

function MusicToggle() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggle = async () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
      return;
    }
    try {
      await audioRef.current.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  return html`
    <div className="fixed bottom-4 right-4 z-50">
      <audio ref=${audioRef} loop preload="metadata" src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"></audio>
      <button onClick=${toggle} className="music-btn inline-flex items-center gap-2 rounded-full border border-wedding-gold/40 px-4 py-2 text-sm shadow-soft" aria-label="Toggle background music">
        ${playing ? html`<${PauseCircle} size=${18} /> Pause Music` : html`<${PlayCircle} size=${18} /> Play Music`}
      </button>
    </div>
  `;
}

function App() {
  const weddingDateText = useMemo(
    () =>
      new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit"
      }).format(new Date(WEDDING_DATE)),
    []
  );

  return html`
    <div>
      <header className="hero relative overflow-hidden border-b border-wedding-beige px-4 py-16 text-center sm:py-20">
        <p className="mb-2 text-xs uppercase tracking-[0.3em] text-wedding-gold">Wedding Invitation</p>
        <h1 className="font-serif text-4xl leading-tight sm:text-6xl">Sama <span className="text-wedding-gold">&</span> Medo</h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm text-wedding-dark/80 sm:text-base">With love and joy, we invite you to celebrate our new beginning.</p>
        <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-wedding-gold/30 bg-white px-4 py-2 text-xs sm:text-sm"><${Heart} size=${14} /> ${weddingDateText}</p>
      </header>
      <${Countdown} />
      <${Timeline} />
      <${ZaffahRoute} />
      <${Gallery} />
      <footer className="border-t border-wedding-beige px-4 py-10 text-center text-sm text-wedding-dark/70">
        <p className="font-serif text-xl text-wedding-gold">Sama & Medo</p>
        <p className="mt-2">Thank you for being part of our special day.</p>
      </footer>
      <${MusicToggle} />
    </div>
  `;
}

createRoot(document.getElementById("root")).render(html`<${App} />`);
