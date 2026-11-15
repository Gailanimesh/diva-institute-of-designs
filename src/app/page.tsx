import { Fragment } from "react";
import Image from "next/image";
import Gallery from "@/components/Gallery";
import Motion from "@/components/Motion";
import { heroPhoto, site } from "@/lib/site";
import logo from "@/photos/logo.webp";
import abcd from "@/photos/abcd.webp";
import classroomDesks from "@/photos/classroom-desks.webp";
import convocation1 from "@/photos/convocation-1.webp";
import convocation3 from "@/photos/convocation-3.webp";
import convocationGroup from "@/photos/convocation-group.webp";

function ButterflyShape() {
  return (
    <>
        <g className="wing wing-left">
          <path d="M-3 2 C -14 -26, -44 -30, -46 -10 C -48 8, -30 22, -5 12 Z" fill="currentColor" />
          <path d="M-9 -4 C -18 -20, -36 -22, -38 -10 C -38 -2, -26 4, -10 2 Z" fill="#fff" />
          <circle cx="-27" cy="9" r="2.2" fill="#fff" />
          <circle cx="-18" cy="11" r="1.5" fill="#fff" />
        </g>
        <g className="wing wing-right">
          <path d="M3 2 C 14 -26, 44 -30, 46 -10 C 48 8, 30 22, 5 12 Z" fill="currentColor" />
          <path d="M9 -4 C 18 -20, 36 -22, 38 -10 C 38 -2, 26 4, 10 2 Z" fill="#fff" />
          <circle cx="27" cy="9" r="2.2" fill="#fff" />
          <circle cx="18" cy="11" r="1.5" fill="#fff" />
        </g>
        <path d="M0 -6 L0 20" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        <circle cx="0" cy="-13" r="4.2" fill="currentColor" />
    </>
  );
}

function Butterfly() {
  return (
    <svg
      className="trail"
      viewBox="0 0 420 190"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <mask id="trail-reveal" maskUnits="userSpaceOnUse">
          <path
            className="trail-mask"
            pathLength="1"
            d="M6 168 C 86 176, 150 150, 176 104 C 200 60, 150 34, 126 66 C 100 102, 168 150, 250 122 C 310 102, 334 78, 352 60"
            stroke="#fff"
            strokeWidth="12"
            strokeLinecap="round"
          />
        </mask>
      </defs>
      <path
        d="M6 168 C 86 176, 150 150, 176 104 C 200 60, 150 34, 126 66 C 100 102, 168 150, 250 122 C 310 102, 334 78, 352 60"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeDasharray="0.1 10"
        mask="url(#trail-reveal)"
      />
      <g transform="translate(368 42) rotate(28)">
        <g className="butterfly">
          <circle r="54" fill="transparent" />
          <g className="hopper">
            <ButterflyShape />
          </g>
        </g>
      </g>
    </svg>
  );
}

export default function Home() {
  const [mainPhone] = site.phones;

  return (
    <>
      <a className="skip" href="#courses">
        Skip to courses
      </a>

      <header className="top">
        <a className="brand" href="#top" aria-label="DIVA Institute of Designs, home">
          <Image src={logo} alt="" width={52} height={52} priority />
          <span>
            <strong>DIVA</strong>
            <small>Institute of Designs</small>
          </span>
        </a>
        <nav aria-label="Sections">
          <a href="#courses">Courses</a>
          <a href="#certificate">Certificate</a>
          <a href="#gallery">Gallery</a>
          <a href="#visit">Visit us</a>
        </nav>
        <a className="btn btn-small" href={site.whatsapp.link}>
          WhatsApp us
        </a>
        <div className="progress" aria-hidden="true">
          <svg className="progress-thread" focusable="false">
            <defs>
              <clipPath id="thread-drawn">
                <rect className="thread-clip" x="0" y="-20" width="0" height="60" />
              </clipPath>
              {/* silk thread in the leaf green of the classroom vine, with the slanted sheen of twisted yarn */}
              <linearGradient
                id="silk"
                gradientUnits="userSpaceOnUse"
                x1="0"
                y1="0"
                x2="6"
                y2="3.5"
                spreadMethod="repeat"
              >
                <stop offset="0" stopColor="#17482a" />
                <stop offset="0.3" stopColor="#2a7038" />
                <stop offset="0.5" stopColor="#b4e0aa" />
                <stop offset="0.7" stopColor="#2f7d3e" />
                <stop offset="1" stopColor="#17482a" />
              </linearGradient>
              <radialGradient id="silk-bead" cx="0.36" cy="0.3" r="0.8">
                <stop offset="0" stopColor="#eefae8" />
                <stop offset="0.42" stopColor="#3f9a50" />
                <stop offset="1" stopColor="#17482a" />
              </radialGradient>
            </defs>
            <g clipPath="url(#thread-drawn)">
              <path className="thread-under" d="" />
              <path className="thread-shadow" d="" transform="translate(0 1.6)" />
              <path className="thread-over" d="" />
              <path className="thread-shine" d="" />
            </g>
            <circle className="thread-glow" r="7" />
            <circle className="thread-tip" r="3.1" />
          </svg>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <h1 className="words">
              {"Learn to stitch, design and draw in Kodakara.".split(" ").map((word, i) => (
                <Fragment key={i}>
                  <span style={{ "--i": i } as React.CSSProperties}>{word}</span>{" "}
                </Fragment>
              ))}
            </h1>
            <p className="lede">
              DIVA is an institute on Vellikulangara Road where women of
              every age learn stitching, designing, embroidery, drawing and
              craft, in the classroom, with a teacher beside them.
            </p>
            <div className="actions">
              <a className="btn" href="#courses">
                See the courses
              </a>
              <a className="link" href={`tel:${mainPhone.tel}`}>
                Call {mainPhone.display}
              </a>
            </div>
          </div>
          <figure className="hero-photo">
            <div className="swatch" data-reveal="wipe">
              <Image
                src={heroPhoto}
                alt="Students at their desks in the DIVA classroom, beside a green wall with the DIVA sign and a hand-painted vine"
                placeholder="blur"
                priority
                sizes="(max-width: 900px) 100vw, 56vw"
              />
            </div>
            <Butterfly />
            <figcaption>A weekday class at the institute.</figcaption>
          </figure>
        </section>

        <section className="courses" id="courses">
          <div className="wrap">
            <h2 data-reveal="rise">What you can learn here</h2>
            <p className="section-lede">
              Two main programmes, and room for embroidery and craft alongside.
              Ask us when the next batch starts.
            </p>

            <article className="course">
              <div className="course-text">
                <h3>Stitching and designing</h3>
                <p>
                  Courses for women of any age who have wanted to make their own
                  clothes and never had the chance to start. You work from the
                  notebook to the machine, with a teacher beside you.
                </p>
                <dl className="facts" data-reveal="rows">
                  <div>
                    <dt>Crash courses</dt>
                    <dd>Short, focused batches for when you have a few free weeks.</dd>
                  </div>
                  <div>
                    <dt>Regular courses</dt>
                    <dd>A full course at a steady pace, from the basics onwards.</dd>
                  </div>
                  <div>
                    <dt>Embroidery and craft</dt>
                    <dd>Hand embroidery and craft ideas to finish what you sew.</dd>
                  </div>
                </dl>
              </div>
              <div className="course-photo" data-reveal="wipe">
                <Image
                  src={classroomDesks}
                  alt="Students drafting in notebooks during a stitching class"
                  placeholder="blur"
                  sizes="(max-width: 900px) 100vw, 44vw"
                />
              </div>
            </article>

            <article className="course course-draw">
              <div className="course-photo abcd" data-reveal="drop">
                <Image
                  src={abcd}
                  alt="abcd, anybody can draw: the drawing programme logo"
                  sizes="(max-width: 900px) 100vw, 40vw"
                />
              </div>
              <div className="course-text">
                <p className="ml" lang="ml">
                  8 മുതൽ 80 വരെ
                </p>
                <h3>abcd: anybody can draw</h3>
                <p>
                  A drawing programme for ages 8 to 80. You do not need to be
                  born with the talent. Once you know the tips and tricks, and
                  give it time and practice, drawing becomes easy, and a good
                  way to unwind.
                </p>
                <ul className="taught" data-reveal="pop">
                  <li>Pencil drawing</li>
                  <li>Painting</li>
                  <li>Clay modelling</li>
                  <li>Fabric painting</li>
                  <li>Mural on fabric</li>
                </ul>
                <p className="note">
                  Holiday and free-time programmes for students. WhatsApp “abcd” to {site.whatsapp.display} for details.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="ways">
          <div className="wrap ways-grid" data-reveal="line">
            <h2 data-reveal="rise">All classes are in person</h2>
            <div>
              <h3>In the classroom</h3>
              <p>
                Classes run at the institute in Kodakara, opposite the Family
                Health Centre. Desks, a teacher at the board, and a room full of
                people learning the same thing as you.
              </p>
            </div>
            <div>
              <h3>No online classes for now</h3>
              <p>
                Stitching needs a machine and tools in front of you, so we do
                not teach online at present. If that changes, we will announce
                it here and on our Facebook page.
              </p>
            </div>
          </div>
        </section>

        <section className="certificate" id="certificate">
          <div className="wrap certificate-grid">
            <div className="certificate-text">
              <h2 data-reveal="rise">You finish in a cap and gown.</h2>
              <p>
                A graduating batch is sent off with a convocation at the institute. You wear
                the gown, your name is called, and you take your certificate
                home. The latest one was in March 2026.
              </p>
              <a className="btn" href={site.whatsapp.link}>
                Ask about the next batch
              </a>
            </div>
            <div className="certificate-photos" data-reveal="tiles">
              <Image
                className="tall"
                src={convocation1}
                alt="A student in a gown and cap receiving her certificate"
                placeholder="blur"
                sizes="(max-width: 900px) 46vw, 22vw"
              />
              <Image
                className="tall"
                src={convocation3}
                alt="A student receiving her certificate under the DIVA sign"
                placeholder="blur"
                sizes="(max-width: 900px) 46vw, 22vw"
              />
              <Image
                className="wide"
                src={convocationGroup}
                alt="The graduating batch seated together with their certificates"
                placeholder="blur"
                sizes="(max-width: 900px) 94vw, 46vw"
              />
            </div>
          </div>
        </section>

        <section className="gallery" id="gallery">
          <div className="wrap">
            <h2 data-reveal="rise">Life at DIVA</h2>
            <p className="section-lede">
              Classes, convocations, Vishu, Christmas. Photos from our Facebook
              page.
            </p>
            <Gallery />
          </div>
        </section>

        <section className="visit" id="visit">
          <div className="wrap visit-grid">
            <div className="visit-text">
              <h2 data-reveal="rise">Visit or call us</h2>
              <address>
                {site.address.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>

              <dl className="contact" data-reveal="rows">
                <div>
                  <dt>Phone</dt>
                  <dd>
                    {site.phones.map((p) => (
                      <a key={p.tel} href={`tel:${p.tel}`}>
                        {p.display}
                      </a>
                    ))}
                  </dd>
                </div>
                <div>
                  <dt>WhatsApp</dt>
                  <dd>
                    <a href={site.whatsapp.link}>{site.whatsapp.display}</a>
                  </dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${site.email}`}>{site.email}</a>
                  </dd>
                </div>
                <div>
                  <dt>Facebook</dt>
                  <dd>
                    <a href={site.facebook}>DIVA Institute Of Designs</a>
                  </dd>
                </div>
              </dl>

              <div className="actions">
                <a className="btn btn-light" href={site.whatsapp.link}>
                  Message us on WhatsApp
                </a>
                <a className="link link-light" href={site.mapLink}>
                  Get directions
                </a>
              </div>
            </div>
            <div className="map" data-reveal="wipe">
              <iframe
                title="Map of the Family Health Centre in Kodakara. The institute is on the opposite side of the road."
                src={site.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot-row">
          <span className="brand">
            <Image src={logo} alt="" width={44} height={44} />
            <span>
              <strong>DIVA</strong>
              <small>Institute of Designs</small>
            </span>
          </span>
          <p>Stitching, designing, embroidery, drawing and craft. Kodakara, Thrissur.</p>
          <p>© {new Date().getFullYear()} DIVA Institute of Designs</p>
        </div>
      </footer>

      <Motion />

      <div className="dock" role="navigation" aria-label="Contact shortcuts">
        <a href={`tel:${mainPhone.tel}`}>Call</a>
        <a href={site.whatsapp.link}>WhatsApp</a>
      </div>
    </>
  );
}
