import TreatmentIndex from "./TreatmentIndex";
import { usePageMotion, Portrait, Progress, ToothLine, Count } from "./Motion";
import { useEffect, useState, type FormEvent } from "react";
import {
  Accessibility,
  Award,
  BadgeCheck,
  CalendarCheck,
  CalendarDays,
  Check,
  CircleParking,
  Clock3,
  CreditCard,
  MapPin,
  Menu,
  Navigation,
  Phone,
  ShieldCheck,
  Smartphone,
  Star,
  X,
} from "lucide-react";

const clinic = "Dr. Pandey's Dental Hospital";
const address =
  "Shop at Plot No. 8A, 40 Feet Rd, Deep Vihar, Vikas Nagar, Uttam Nagar, New Delhi, Delhi 110059";
const phone = "+91 85958 66434";
const tel = "tel:+918595866434";
const whatsapp = "https://wa.me/918595866434";
const hours = "Monday to Sunday, 9:30 AM to 10:30 PM";
const location = encodeURIComponent(address);
const treatments = [
  [
    "Root Canal Treatment (RCT)",
    "Removes infected tissue from inside a tooth and seals the canals.",
  ],
  [
    "Dental implants",
    "Places a post in the jaw to support a replacement tooth.",
  ],
  ["Braces", "Uses brackets and wires to gradually move teeth into alignment."],
  [
    "Clear aligners",
    "Uses removable clear trays to gradually straighten teeth.",
  ],
  ["Tooth extractions", "Removes a tooth from its socket in the jaw."],
  [
    "Dental crowns and bridges",
    "Covers damaged teeth or fills gaps left by missing teeth.",
  ],
  [
    "Pediatric dentistry",
    "Provides dental checkups and treatment for children.",
  ],
  ["Teeth whitening", "Lightens the colour of teeth by reducing stains."],
  [
    "Emergency toothache care",
    "Checks the cause of sudden tooth pain and treats it.",
  ],
];
const facilities = [
  [Accessibility, "Wheelchair-accessible entrance"],
  [Accessibility, "Wheelchair-accessible seating"],
  [CircleParking, "On-site parking"],
  [Smartphone, "Google Pay accepted"],
  [CreditCard, "Debit cards accepted"],
  [CalendarCheck, "Appointments recommended"],
] as const;
const links = [
  ["Treatments", "treatments"],
  ["Our dentist", "dentist"],
  ["Facilities", "facilities"],
  ["Visit us", "visit"],
];
function Brand({ intro = false }: { intro?: boolean }) {
  return (
    <a href="#top" className="brand" aria-label={clinic}>
      <svg
        width="46"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {intro ? (
          <ToothLine d="M26 7C15 1 4 5 5 17c0 5 4 10 5 17 2 12 6 13 9 1 3-14 8-14 11 0 2 10 6 12 9-3 1-6 6-11 4-18" />
        ) : (
          <path d="M26 7C15 1 4 5 5 17c0 5 4 10 5 17 2 12 6 13 9 1 3-14 8-14 11 0 2 10 6 12 9-3 1-6 6-11 4-18" />
        )}
        <path
          d="M14 12q8 7 17-1M37 2q0 7 7 7-7 0-7 7 0-7-7-7 7 0 7-7Z"
          strokeWidth="2.1"
        />
      </svg>
      <span>
        Dr. Pandey's<small>Dental Hospital</small>
      </span>
    </a>
  );
}
function WA() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M3.6 17.2A10 10 0 1 1 7 20.6L2 22Z" />
      <path
        fill="currentColor"
        stroke="none"
        d="M7 7c1-1 2-1 2.4 0l1 2c.4.8-.6 1.4-1 2 .8 1.8 2.1 3.1 4 3.8l1.4-1.6q.4-.4 1 0l2.2 1c1.3 1-1 4.4-4 3.3C9 16 4.3 10.5 7 7"
      />
    </svg>
  );
}
function Actions() {
  return (
    <div className="actions">
      <a className="btn" href={tel}>
        <Phone />
        Call
      </a>
      <a className="btn coral" href="#book">
        <CalendarDays />
        Book<span className="hidden xl:inline"> appointment</span>
      </a>
    </div>
  );
}
function Header() {
  const [compact, setCompact] = useState(false),
    [open, setOpen] = useState(false);
  useEffect(() => {
    const update = () => setCompact(window.scrollY > 48);
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header className={compact ? "compact" : ""}>
      <div
        className="wrap flex items-center justify-between"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        <Brand intro />
        <nav className={open ? "shown" : ""}>
          {links.map(([label, id]) => (
            <a href={"#" + id} key={id}>
              {label}
            </a>
          ))}
        </nav>
        <Actions />
        <button
          className="menu"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
function Rating() {
  return (
    <div className="rating flex items-center">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M22.6 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.94a5.1 5.1 0 0 1-2.2 3.34v2.77h3.56c2.09-1.92 3.3-4.75 3.3-8.12"
        />
        <path
          fill="#34A853"
          d="M12 23c2.97 0 5.46-.98 7.3-2.63l-3.56-2.77C12 20 7.2 18 5.8 14.1H2.1V17A11 11 0 0 0 12 23"
        />
        <path
          fill="#FBBC05"
          d="M5.8 14.1a7 7 0 0 1 0-4.2V7H2.1a11 11 0 0 0 0 10Z"
        />
        <path
          fill="#EA4335"
          d="M5.8 9.9C7.4 5 13 4 16.2 7.2l3.2-3.1A11 11 0 0 0 2.1 7Z"
        />
      </svg>
      <strong>
        <Count end={5} decimal />
      </strong>
      <span className="flex gap-0.5">
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} size={17} fill="#FFB529" stroke="#FFB529" />
        ))}
      </span>
      <span className="reviews">
        <Count end={160} /> Google reviews
      </span>
    </div>
  );
}
function Hero() {
  return (
    <section aria-label="Hospital overview">
      <div className="wrap hero">
        <div className="intro">
          <div className="eyebrow">
            <MapPin size={17} />
            Uttam Nagar, New Delhi
          </div>
          <h1>
            <span>Dr.</span> <span>Pandey's</span>
            <br />
            <em>
              <span>Dental</span> <span>Hospital</span>
            </em>
          </h1>
          <p>
            Dental care for adults and children in Uttam Nagar. Open every day
            from 9:30 AM to 10:30 PM.
          </p>
          <div className="heroBtns">
            <a href={tel} className="btn coral">
              <Phone />
              Call now
            </a>
            <a href="#book" className="btn">
              <CalendarDays />
              Book appointment
            </a>
          </div>
          <Rating />
        </div>
        <img
          className="art"
          width={2225}
          height={1824}
          src="/tooth.jpg"
          alt="Illustration of a white tooth surrounded by mint leaves"
        />
      </div>
      <div className="trust">
        <div className="wrap grid grid-cols-3">
          {(
            [
              [ShieldCheck, "NABH", "Accredited"],
              [Award, "CGHS", "Empanelled"],
              [BadgeCheck, "DGEHS", "Empanelled"],
            ] as const
          ).map(([Icon, name, label]) => (
            <div key={name}>
              <Icon />
              <span>
                <strong>{name}</strong>
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function Dentist() {
  const [missing, setMissing] = useState(false);
  return (
    <section id="dentist" className="mint">
      <div className="wrap blockPad split">
        <Portrait>
          {missing ? (
            <div className="initials" aria-hidden="true">
              NP
            </div>
          ) : (
            <img
              className="rounded-3xl max-h-96 mx-auto"
              src="/dr-nandlal-pandey-recognition.webp"
              alt="Dr. Nandlal Pandey receiving recognition"
              width={600}
              height={720}
              loading="lazy"
              onError={() => setMissing(true)}
            />
          )}
        </Portrait>
        <div>
          <div className="eyebrow">Meet the dentist</div>
          <h2>Dr. Nandlal Pandey</h2>
          {/* [ADD CREDENTIALS] */}
          <a href="#book" className="btn coral">
            <CalendarDays />
            Book appointment
          </a>
        </div>
      </div>
    </section>
  );
}
function OpenStatus() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(id);
  }, []);
  const time = now.toLocaleTimeString("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
  });
  const open = time >= "09:30" && time < "22:30";
  return <span className="status">{open ? "● Open now" : "Closed"}</span>;
}
function Appointment({
  choice,
  setChoice,
}: {
  choice: string;
  setChoice: (s: string) => void;
}) {
  const [message, setMessage] = useState("");
  const [day, setDay] = useState("Today");
  useEffect(() => {
    setMessage("");
  }, [choice]);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const url =
      whatsapp +
      "?text=" +
      encodeURIComponent(
        `Hello, I'd like to request an appointment at ${clinic}.\nName: ${data.get("name")}\nPhone: ${data.get("phone")}\nTreatment: ${choice}\nPreferred day: ${day === "date" ? data.get("appointmentDate") : day}\nPreferred time: ${data.get("time")} IST`,
      );
    setMessage(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }
  return (
    <section id="book" className="wrap blockPad split">
      <div>
        <h2>Book an appointment</h2>
        <p>
          Send your preferred time on WhatsApp. Appointments are subject to
          confirmation.
        </p>
        <div className="flex flex-wrap gap-5 mt-4">
          <a href={tel} className="textLink">
            <Phone />
            {phone}
          </a>
          <a href={whatsapp} className="textLink">
            <WA />
            WhatsApp
          </a>
        </div>
      </div>
      <form
        onSubmit={submit}
        onChange={() => setMessage("")}
        className="grid gap-5 sm:grid-cols-2"
      >
        <label>
          Name
          <input
            name="name"
            autoComplete="name"
            required
            pattern=".*\S.*"
            placeholder="Your name"
          />
        </label>
        <label>
          Phone
          <input
            type="tel"
            autoComplete="tel"
            name="phone"
            required
            pattern="(?:\+?91[ ]?)?[0-9]{5}[ ]?[0-9]{5}"
            title="Enter a 10-digit phone number, optionally with +91"
            placeholder="10-digit number"
          />
        </label>
        <label>
          Treatment
          <select
            value={choice}
            required
            onChange={(e) => setChoice(e.target.value)}
          >
            <option value="">Select treatment</option>
            {treatments.map(([name]) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <label>
          Preferred day
          <select name="day" value={day} onChange={(e) => setDay(e.target.value)} required>
            <option value="Today">Today</option>
            <option value="Tomorrow">Tomorrow</option>
            <option value="date">Choose a date</option>
          </select>
        </label>
        {day === "date" && (
          <label>
            Select date
            <input type="date" name="appointmentDate" required />
          </label>
        )}
        <label>
          Preferred time (IST)
          <input type="time" name="time" min="09:30" max="22:30" required />
        </label>
        <button className="btn coral sm:col-span-2">
          <WA />
          Request via WhatsApp
        </button>
        {message && (
          <div role="status" className="sm:col-span-2">
            <strong className="flex gap-2">
              <Check />
              Request prepared
            </strong>
            Send the message in WhatsApp to complete your request.{" "}
            <a className="textLink" href={message}>
              Reopen WhatsApp
            </a>
          </div>
        )}
      </form>
    </section>
  );
}
export default function App() {
  usePageMotion();
  const [choice, setChoice] = useState("");
  return (
    <div id="top">
      <Progress />
      <Header />
      <main>
        <Hero />
        <TreatmentIndex treatments={treatments} onBook={setChoice} />
        <Dentist />
        <section id="facilities" className="wrap blockPad">
          <h2 className="text-center">Facilities</h2>
          <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {facilities.map(([Icon, text]) => (
              <li className="flex items-center gap-4" key={text}>
                <Icon />
                {text}
              </li>
            ))}
          </ul>
        </section>
        <section id="visit" className="mint">
          <div className="wrap split blockPad">
            <div>
              <h2>Visit us</h2>
              <p className="detail">
                <MapPin />
                {address}
              </p>
              <div className="detail">
                <Clock3 />
                <div>
                  {hours}
                  <br />
                  <OpenStatus />
                </div>
              </div>
              <a
                className="btn mt-6"
                href={`https://www.google.com/maps/dir/?api=1&destination=${location}`}
                target="_blank"
                rel="noreferrer"
              >
                <Navigation />
                Get directions
              </a>
            </div>
            <iframe
              loading="lazy"
              title="Hospital address on Google Maps"
              className="w-full h-80 rounded-2xl border border-teal-100"
              src={`https://maps.google.com/maps?q=${location}&z=16&output=embed`}
            />
          </div>
        </section>
        <Appointment choice={choice} setChoice={setChoice} />
      </main>
      <footer>
        <div className="wrap grid gap-6 md:grid-cols-3 items-center">
          <Brand />
          <p>{address}</p>
          <div>
            <a href={tel} className="textLink">
              {phone}
            </a>
            <p>{hours}</p>
          </div>
        </div>
      </footer>
      <div className="bottom">
        <Actions />
      </div>
    </div>
  );
}
