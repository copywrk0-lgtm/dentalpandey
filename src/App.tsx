import TreatmentIndex from "./TreatmentIndex";
import { usePageMotion, Portrait, Progress, ToothLine, Count } from "./Motion";
import { useEffect, useState, type FormEvent } from "react";
import {
  Accessibility,
  CalendarDays,
  Check,
  CircleParking,
  Clock3,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
  Star,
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
] as const;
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
function Actions({ className = "" }: { className?: string }) {
  return (
    <div className={`actions ${className}`}>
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
  return (
    <header>
      <div className="wrap header-inner">
        <a href="#top" className="header-brand" aria-label={clinic}>
          <span>Dr. Pandey's Dental Hospital</span>
          <small>Uttam Nagar, New Delhi</small>
        </a>
        <Actions className="header-actions" />
      </div>
    </header>
  );
}
function Rating() {
  return (
    <div className="rating flex items-center">
      <span className="flex gap-0.5" aria-label="5 out of 5 stars">
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} size={17} fill="#FFB529" stroke="#FFB529" />
        ))}
      </span>
      <strong>
        <Count end={5} decimal />
      </strong>
      <span className="reviews">
        <Count end={160} /> Google reviews
      </span>
    </div>
  );
}
function Hero() {
  return (
    <section className="hero-section" aria-label="Hospital overview">
      <div className="wrap hero">
        <div className="intro">
          <div className="eyebrow hero-location">
            <MapPin size={15} />
            UTTAM NAGAR, NEW DELHI
          </div>
          <h1>
            <span>Dental care on 40 Feet Road,</span>
            <span>every day of the week</span>
          </h1>
          <p>
            Dr. Pandey's Dental Hospital in Deep Vihar, Uttam Nagar. Nine
            treatments under one roof, from root canals to clear aligners, with
            Dr. Nandlal Pandey.
          </p>
          <div className="heroBtns">
            <a href={tel} className="btn coral">
              <Phone />
              Call now
            </a>
            <a href="#book" className="btn hero-book">
              <CalendarDays />
              Book appointment
            </a>
          </div>
          <Rating />
          <div className="hero-credentials">
            <span><ShieldCheck size={16} />NABH accredited</span>
            <span><ShieldCheck size={16} />CGHS empanelled</span>
            <span><ShieldCheck size={16} />DGEHS empanelled</span>
          </div>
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
            <div className="image-reveal dentist-image-reveal">
              <img
                className="rounded-3xl max-h-96 mx-auto"
                src="/dr-nandlal-pandey-recognition.webp"
                alt="Dr. Nandlal Pandey receiving recognition"
                width={600}
                height={720}
                loading="lazy"
                onError={() => setMissing(true)}
              />
            </div>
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
        <div className="treatment-marquee" aria-label="Treatments and services">
          <div className="treatment-marquee-track">
            <div className="treatment-marquee-group">
              <span>Dental implants</span><i>✦</i><span>Root canal treatment</span><i>✦</i><span>Braces</span><i>✦</i><span>Clear aligners</span><i>✦</i><span>Smile design</span><i>✦</i><span>Paediatric dentistry</span><i>✦</i>
            </div>
            <div className="treatment-marquee-group" aria-hidden="true">
              <span>Dental implants</span><i>✦</i><span>Root canal treatment</span><i>✦</i><span>Braces</span><i>✦</i><span>Clear aligners</span><i>✦</i><span>Smile design</span><i>✦</i><span>Paediatric dentistry</span><i>✦</i>
            </div>
          </div>
        </div>
        <section className="patient-first" aria-labelledby="patient-first-title">
          <div className="wrap patient-first-inner">
            <div className="patient-first-intro">
              <span className="patient-first-eyebrow">Patient-first dentistry</span>
              <h2 id="patient-first-title">Dental care built around you.</h2>
              <p>
                Good dental care starts with listening, a careful assessment and
                a clear explanation of available options.
              </p>
            </div>
            <div className="patient-first-grid">
              <article>
                <span className="patient-first-number">01</span>
                <h3>Clear explanations</h3>
                <p>Understand the condition, proposed treatment and alternatives before making a decision.</p>
              </article>
              <article>
                <span className="patient-first-number">02</span>
                <h3>Individual care</h3>
                <p>Treatment recommendations should reflect your oral health, needs and clinical assessment.</p>
              </article>
              <article>
                <span className="patient-first-number">03</span>
                <h3>Prevention matters</h3>
                <p>Practical advice can help you care for your teeth and gums between visits.</p>
              </article>
              <article>
                <span className="patient-first-number">04</span>
                <h3>A hygienic environment</h3>
                <p>Ask the clinical team about instrument sterilisation and the precautions followed during your visit.</p>
              </article>
            </div>
          </div>
        </section>
        <TreatmentIndex treatments={treatments} onBook={setChoice} />
        <Dentist />
        <section id="facilities" className="wrap blockPad">
          <h2 className="text-center">Facilities</h2>
          <div className="grid lg:grid-cols-[1fr_1.1fr] gap-10 items-center">
            <div className="image-reveal facility-image-reveal">
              <img
                src="/clinic-treatment-room.webp"
                alt="Treatment room at Dr. Pandey's Dental Hospital"
                className="w-full aspect-[5/3] object-cover rounded-2xl"
                loading="lazy"
              />
            </div>
            <ul className="grid sm:grid-cols-2 gap-5">
              {facilities.map(([Icon, text]) => (
                <li className="flex items-center gap-4" key={text}>
                  <Icon />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="preventive-care" aria-labelledby="preventive-title">
          <div className="wrap preventive-inner">
            <span className="preventive-eyebrow">Preventive dental care</span>
            <h2 id="preventive-title">Make oral health part of your routine.</h2>
            <p className="preventive-lede">
              Ask the clinic about a preventive-care schedule that suits your age,
              dental history and needs.
            </p>
            <div className="preventive-grid">
              <article>
                <span>01 / Everyday</span>
                <h3>Daily oral care</h3>
                <ul>
                  <li>Brush twice daily with fluoride toothpaste.</li>
                  <li>Clean between teeth every day.</li>
                  <li>Limit frequent sugary snacks and drinks.</li>
                </ul>
              </article>
              <article>
                <span>02 / Routine</span>
                <h3>Regular check-ups</h3>
                <ul>
                  <li>Discuss a check-up interval with your dentist.</li>
                  <li>Ask about professional cleaning if needed.</li>
                  <li>Bring up sensitivity, bleeding or discomfort early.</li>
                </ul>
              </article>
              <article>
                <span>03 / Personal</span>
                <h3>A care plan for you</h3>
                <ul>
                  <li>Review your dental and medical history.</li>
                  <li>Understand treatment choices and costs.</li>
                  <li>Follow the after-care guidance you receive.</li>
                </ul>
              </article>
            </div>
          </div>
        </section>
        <section className="faq-section" aria-labelledby="faq-title">
          <div className="wrap faq-inner">
            <div className="faq-intro">
              <span className="faq-eyebrow">Need to know</span>
              <h2 id="faq-title">Frequently asked questions.</h2>
              <p>Still unsure? Call the hospital and speak with the team.</p>
              <a className="btn coral faq-call" href={tel}>
                Call the clinic ↗
              </a>
            </div>
            <div className="faq-list">
              <details open>
                <summary>How often should I visit a dentist?</summary>
                <p>Many people benefit from a routine dental check-up about every six months. Your dentist may suggest a different interval based on your oral health and risk factors.</p>
              </details>
              <details>
                <summary>Do I need an appointment before visiting?</summary>
                <p>Appointments are recommended. Call the clinic before travelling to confirm availability and discuss the care you need.</p>
              </details>
              <details>
                <summary>Can children visit for dental check-ups?</summary>
                <p>Yes. The clinic provides pediatric dentistry. Contact the team to discuss your child’s age, concerns and appointment needs.</p>
              </details>
              <details>
                <summary>What should I do if I have a toothache?</summary>
                <p>Contact the clinic for advice and an assessment. Seek prompt dental care for severe or worsening pain, swelling, fever or injury.</p>
              </details>
              <details>
                <summary>Are braces and aligners suitable for everyone?</summary>
                <p>Not always. Suitability depends on your teeth, bite and oral health. A dentist or orthodontic assessment can help identify appropriate options.</p>
              </details>
              <details>
                <summary>How do I find the clinic?</summary>
                <p>{address}. Use the Visit section for directions, or call {phone} if you need help locating the hospital.</p>
              </details>
            </div>
          </div>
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
