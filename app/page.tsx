const PHONE = "(209) 417-4653";
const PHONE_HREF = "tel:+12094174653";
const ADDRESS = "812 Susan St, Patterson, CA 95363";
const MAPS = "https://www.google.com/maps/search/?api=1&query=JJM%20Enterprizes&query_place_id=ChIJVVURk8azkYAR6u6EeBNFDrA";
const YELP = "https://www.yelp.com/biz/jjm-enterprizes-patterson";

const SERVICES = [
  { name: "Window repair", note: "Fixed, not replaced." },
  { name: "Safety banister install", note: "Stair rails, grab bars." },
  { name: "TV mounting", note: "Home & commercial." },
  { name: "Fence repair & install", note: "Wood, chain-link, vinyl." },
  { name: "Tree services", note: "Trim, removal, limbing." },
  { name: "General handyman", note: "Doors, drywall, odd jobs." },
];

const STORIES = [
  {
    no: "01",
    title: "The windows other contractors wanted to replace.",
    body:
      "A building owner needed windows fixed. Three contractors told him the only option was full replacement. Jesse looked at them, figured out the actual problem, and repaired them — saving the owner thousands of dollars. No upsell. No scare tactics. Just the honest repair.",
    tag: "Window repair · commercial",
  },
  {
    no: "02",
    title: "The banister installed after the stroke.",
    body:
      "After a family member had a stroke, a family needed a safety banister installed at home. Jesse took the job personally, built it skillfully, and did it with the kind of friendliness that made a hard moment a little easier to live with.",
    tag: "Safety banister · residential",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "name": "JJM Enterprizes",
  "description":
    "Handyman services in Patterson, CA operated by Jesse Torres. Window repair, banister installation, fence repair, TV mounting, tree services.",
  "telephone": "+12094174653",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "812 Susan St",
    "addressLocality": "Patterson",
    "addressRegion": "CA",
    "postalCode": "95363",
    "addressCountry": "US",
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5",
    "reviewCount": "25",
  },
  "areaServed": "Patterson, CA and surrounding Stanislaus County",
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="border-b border-rule">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-5 flex items-center justify-between gap-6">
          <a href="#" className="flex items-baseline gap-3">
            <span className="font-display text-3xl leading-none">JJM</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-2">
              Enterprizes · Est. Patterson, CA
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-7 text-sm text-ink-2">
            <a href="#services" className="hover:text-pop">What we do</a>
            <a href="#stories" className="hover:text-pop">Stories</a>
            <a href="#area" className="hover:text-pop">Area</a>
            <a href="#contact" className="hover:text-pop">Contact</a>
          </nav>
          <a
            href={PHONE_HREF}
            className="bg-ink text-paper px-4 py-2 text-sm font-bold hover:bg-pop transition-colors"
          >
            {PHONE}
          </a>
        </div>
      </header>

      <main id="main" className="flex-1">
        {/* Hero — asymmetric composition */}
        <section className="border-b border-rule">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-10 pt-14 pb-20 lg:pt-20 lg:pb-28">
            <div className="grid grid-cols-12 gap-6 items-end">
              <div className="col-span-12 lg:col-span-8">
                <div className="mb-5">
                  <span className="sticker font-mono text-xs">
                    ★★★★★ · 25 reviews
                  </span>
                </div>
                <h1 className="font-display font-normal leading-[0.9] text-[clamp(3rem,10vw,8.5rem)] tracking-[-0.01em]">
                  <span>The handyman</span><br />
                  <span className="italic text-steel">who fixes</span><br />
                  <span>instead of <span className="marker">replaces</span>.</span>
                </h1>
              </div>
              <div className="col-span-12 lg:col-span-4 flex flex-col gap-5 lg:mb-3">
                <p className="text-lg text-ink-2 leading-relaxed">
                  Jesse Torres has been Patterson&rsquo;s go-to handyman for a
                  reason: he finds cost-saving solutions other contractors miss.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="chip">Windows</span>
                  <span className="chip">Banisters</span>
                  <span className="chip">Fencing</span>
                  <span className="chip">Trees</span>
                  <span className="chip">TV mounts</span>
                  <span className="chip">+ more</span>
                </div>
                <a
                  href={PHONE_HREF}
                  className="mt-2 inline-flex items-center justify-center gap-2 bg-ink text-paper px-6 py-4 text-base font-bold hover:bg-pop transition-colors"
                >
                  Call Jesse · {PHONE}
                </a>
              </div>
            </div>

            <div className="dash-rule mt-16 lg:mt-20" />

            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
              {[
                { k: "5.0★", v: "Google rating" },
                { k: "25", v: "Verified reviews" },
                { k: "Patterson", v: "+ Stanislaus County" },
                { k: "Jesse", v: "Owner · on every job" },
              ].map((s) => (
                <div key={s.k}>
                  <div className="font-display text-4xl lg:text-5xl">{s.k}</div>
                  <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-2">
                    {s.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="border-b border-rule bg-paper-2">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
            <div className="grid lg:grid-cols-12 gap-10 items-end mb-12">
              <div className="lg:col-span-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-2 mb-3">
                  Services
                </div>
                <h2 className="font-display font-normal text-5xl lg:text-6xl leading-[0.95]">
                  A <span className="italic text-oak">short list</span>,<br />done right.
                </h2>
              </div>
              <p className="lg:col-span-6 text-lg text-ink-2 leading-relaxed">
                Jesse keeps his service list small on purpose. Each line is
                something he has been doing for years, with the reviews to
                prove it. If it&rsquo;s not on the list, call anyway — if it&rsquo;s
                in his skill set, he&rsquo;ll tell you.
              </p>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-y border-ink divide-ink">
              {SERVICES.map((s, i) => (
                <li
                  key={s.name}
                  className={`p-7 lg:p-10 border-ink ${i % 3 !== 2 ? "lg:border-r" : ""} ${i % 2 === 0 ? "sm:border-r lg:border-r" : ""} ${i < SERVICES.length - (SERVICES.length % 3 || 3) ? "border-b" : ""}`}
                >
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-2 mb-3">
                    0{i + 1}
                  </div>
                  <h3 className="font-display text-3xl lg:text-4xl leading-tight">{s.name}</h3>
                  <p className="mt-2 text-ink-2">{s.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Stories — 2 hero testimonials */}
        <section id="stories" className="border-b border-rule">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
            <div className="max-w-2xl mb-14">
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-2 mb-3">
                Two jobs that show what we&rsquo;re about
              </div>
              <h2 className="font-display font-normal text-5xl lg:text-6xl leading-[0.95]">
                The work<br /><span className="italic text-pop">speaks for itself.</span>
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-10 lg:gap-14">
              {STORIES.map((s) => (
                <figure key={s.no} className="grid gap-5">
                  <div className="flex items-baseline gap-4">
                    <div className="font-display italic text-6xl text-oak leading-none">{s.no}</div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-2">
                      {s.tag}
                    </div>
                  </div>
                  <h3 className="font-display text-3xl lg:text-4xl leading-tight">
                    {s.title}
                  </h3>
                  <p className="text-[17px] text-ink-2 leading-[1.75]">{s.body}</p>
                </figure>
              ))}
            </div>

            <div className="dash-rule mt-16" />
            <p className="mt-6 font-display italic text-ink-2 text-xl max-w-[55ch]">
              Twenty-five reviews. Five stars across the board. Every one earned by
              showing up on time and solving the problem the right way.
            </p>
          </div>
        </section>

        {/* Area */}
        <section id="area" className="bg-ink text-paper border-b border-rule">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-20 lg:py-28 grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-paper/60 mb-3">
                Service area
              </div>
              <h2 className="font-display font-normal text-5xl lg:text-6xl leading-[0.95]">
                Patterson,<br /><span className="italic text-pop">and next door.</span>
              </h2>
              <p className="mt-6 text-lg text-paper/75 leading-relaxed max-w-md">
                Based at 812 Susan St in Patterson. Jesse runs jobs across Stanislaus
                County and into western Merced County.
              </p>
            </div>
            <ul className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-x-5 gap-y-3 font-display text-2xl self-center">
              {[
                "Patterson",
                "Newman",
                "Westley",
                "Crows Landing",
                "Turlock",
                "Modesto",
                "Ceres",
                "Riverbank",
                "Gustine",
                "Grayson",
                "Salida",
                "Tracy",
              ].map((c, i) => (
                <li key={c} className="border-b border-paper/20 pb-2 flex items-baseline gap-2">
                  <span className="font-mono text-[10px] text-paper/60">0{(i + 1).toString().padStart(2, "0")}</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Contact */}
        <section id="contact">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
            <div className="grid lg:grid-cols-12 gap-12">
              <div className="lg:col-span-7">
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-2 mb-3">
                  Contact
                </div>
                <h2 className="font-display font-normal text-[clamp(3rem,9vw,7rem)] leading-[0.92]">
                  Call Jesse<br />
                  <span className="italic text-steel">for a fair quote.</span>
                </h2>
                <a
                  href={PHONE_HREF}
                  className="mt-10 inline-block font-display text-5xl lg:text-6xl border-b-2 border-pop pb-1 hover:text-pop transition-colors"
                >
                  {PHONE}
                </a>
                <p className="mt-6 max-w-lg text-ink-2 leading-relaxed text-lg">
                  No appointment-booking wall and no call center — just Jesse. Leave a
                  voicemail if it rings out and he&rsquo;ll return it the same day.
                </p>
              </div>
              <div className="lg:col-span-5 grid gap-4 self-start">
                <div className="border border-rule p-6 bg-paper-2">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-2 mb-2">
                    Address
                  </div>
                  <div className="font-display text-xl leading-tight">{ADDRESS}</div>
                  <a
                    href={MAPS}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-block text-sm text-steel hover:text-pop underline underline-offset-4"
                  >
                    Open in Google Maps →
                  </a>
                </div>
                <div className="border border-rule p-6 bg-paper-2">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-2 mb-2">
                    Owner
                  </div>
                  <div className="font-display text-xl">Jesse Torres</div>
                  <div className="text-sm text-ink-2 mt-1">Patterson, CA · since the first job.</div>
                </div>
                <div className="border border-rule p-6 bg-paper-2">
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-2 mb-2">
                    Reviews
                  </div>
                  <a href={YELP} target="_blank" rel="noreferrer" className="font-display text-xl hover:text-pop underline underline-offset-4">
                    Yelp →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-rule bg-paper-2">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-10 flex flex-wrap items-center justify-between gap-4 text-sm text-ink-2">
          <div className="flex items-baseline gap-3">
            <span className="font-display text-2xl text-ink">JJM</span>
            <span>Enterprizes · Patterson, CA</span>
          </div>
          <div className="flex items-center gap-5">
            <a href={PHONE_HREF} className="hover:text-pop">{PHONE}</a>
            <span>·</span>
            <span>© {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
