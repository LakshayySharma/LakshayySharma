import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Globe2,
  ArrowUp,
  AudioLines,
} from "lucide-react";
import Navigation, { Interview } from "@/components/Navigation";
import Silk from "@/components/Silk";
import { Storefront, Stability, Scores, Checkout, Analytics } from "@/components/Impact";
import Stage from "@/components/Stage";
import { resume } from "@/components/chapters";

function Portrait() {
  return (
    <div className="portrait">
      <Image
        src="/portrait.png"
        alt="Lakshay Sharma"
        fill
        sizes="(max-width: 760px) 100vw, 60vw"
        priority
      />
    </div>
  );
}
export default function Home() {
  return (
    <>
      <Navigation />
      <Stage />
      <main id="main" tabIndex={-1}>
        <section id="hero">
          <Portrait />
          <Silk />
          <div className="intro">
            <div className="label">
              <span className="dot" />
              Senior Frontend Engineer
            </div>
            <h1>
              <span>Lakshay</span> <em>Sharma</em>
            </h1>
            <p>
              I build faster storefronts at Solveda, a Saksoft company. From the
              first render to the final click.
            </p>
            <div className="actions">
              <a className="button" href="#projects">
                View work <ArrowDown />
              </a>
              <a className="textlink" href={resume} download>
                Résumé <Download />
              </a>
            </div>
          </div>
          <div className="baseline label">
            <a href="#challenge">
              <span className="mouse" />
              Scroll to explore
            </a>
            <span>
              <Globe2 size={16} />
              Delhi NCR, India
            </span>
          </div>
        </section>
        <section id="challenge" className="story">
          <div>
            <div className="label">
              02 / 07 &nbsp; • &nbsp; Solveda Software · A Saksoft company
            </div>
            <h2>
              Moving to <em>Next.js.</em>
            </h2>
            <p>
              A busy storefront was sending too much JavaScript to shoppers. I
              led its move from React and JavaScript to Next.js and TypeScript.
            </p>
            <p>
              I chose what to render on the server for each route and kept
              interactive controls in the browser. That cut the JavaScript
              shoppers had to download.
            </p>
            <a className="textlink" href="#solution">
              Debugging production <ArrowDown />
            </a>
          </div>
          <Storefront />
        </section>
        <section id="solution" className="story">
          <div>
            <div className="label">
              03 / 07 &nbsp; • &nbsp; Solveda · Production stability
            </div>
            <h2>
              A restart <em>every 30 min.</em>
            </h2>
            <p>
              Our Next.js application pods kept restarting. I traced the problem
              to memory leaks, inefficient caching and a Redux store shared
              across server and client that kept growing.
            </p>
            <p>
              After I refactored the code to reduce memory and CPU use, we saw
              <strong> almost no restarts over an entire sprint.</strong>
            </p>
          </div>
          <Stability />
        </section>
        <section id="projects" className="panel">
          <div className="label">
            04 / 07 &nbsp; • &nbsp; Solveda Software · A Saksoft company
          </div>
          <h2>
            Selected <em>work.</em>
          </h2>
          <article>
            <div>
              <h3>Faster storefronts</h3>
              <p>
                I led performance improvements across key storefront templates,
                focusing on Core Web Vitals and keeping layouts stable as pages
                loaded. Desktop and mobile performance scores nearly doubled.
              </p>
              <p>
                I also worked with the SEO team on changes that helped grow
                organic traffic by about 22% in three to four months.
              </p>
            </div>
            <Scores />
          </article>
          <article>
            <div>
              <h3>Moores Clothing</h3>
              <p>
                I designed and built a wallet for saved cards and addresses.
                Returning shoppers could use fast checkout or resume a purchase
                where they left off.
              </p>
              <p>
                I rolled out both flows using API-driven feature flags and
                worked with the product team to A/B test changes to checkout.
              </p>
              <div className="impact-stat">
                <em>≈12%</em> less checkout drop-off
              </div>
            </div>
            <Checkout />
          </article>
          <article id="analytics" aria-labelledby="analytics-title">
            <div>
              <div className="label">Solveda · E-commerce analytics</div>
              <h3 id="analytics-title">Where do shoppers drop off?</h3>
              <p>
                I connected storefront interactions to Google Analytics 4
                (GA4) by pushing events into the frontend <code>dataLayer</code>.
                I worked with Google Tag Manager to pass those events to GA4.
              </p>
              <p>
                The product team could then compare how many shoppers reached
                each step, pinpoint where they left and decide which checkout
                changes to test next.
              </p>
            </div>
            <Analytics />
          </article>
          <article>
            <div>
              <h3>Jos. A. Bank</h3>
              <p>
                I investigated production bugs in a legacy JavaScript and jQuery
                storefront. I used Chrome DevTools to find slow code, fixed
                third-party integrations and improved the data sent to Google
                Tag Manager.
              </p>
            </div>
            <div>
              <h3>Release quality</h3>
              <p>
                For the Next.js migration, I established component tests with
                Jest and React Testing Library and added Playwright coverage for
                critical user journeys.
              </p>
            </div>
          </article>
        </section>
        <section id="laxmock" className="panel">
          <div>
            <div className="label">
              05 / 07 &nbsp; • &nbsp; Personal project
            </div>
            <h2>
              Lax<em>Mock.</em>
            </h2>
            <p>
              I built an AI interview platform that listens to your answer and
              asks a follow-up. You can talk, type, write code or draw a system
              design.
            </p>
            <p className="stack">
              Next.js · Whisper · Gemini · PostgreSQL · Cloud Run
            </p>
            <a
              className="button"
              href="https://laxmock.com"
              target="_blank"
              rel="noreferrer"
            >
              Visit LaxMock <ArrowUpRight />
            </a>
          </div>
          <aside>
            <div className="label">
              <AudioLines /> Sample interview
            </div>
            <Interview />
          </aside>
        </section>
        <section id="profile" className="panel">
          <div className="label">06 / 07 &nbsp; • &nbsp; About me</div>
          <h2>
            Behind the <em>work.</em>
          </h2>
          <div className="bio">
            <Image
              src="/portrait.png"
              width={440}
              height={440}
              alt="Lakshay Sharma"
            />
            <div>
              <p>
                I’m based in Delhi NCR. At Solveda, I work with design, product,
                SEO and backend teams on enterprise storefronts. I also mentor
                junior engineers and review code with the team.
              </p>
              <dl>
                <dt>Feb 2023 — Present</dt>
                <dd>
                  Senior Software Engineer (Frontend), Solveda Software · A
                  Saksoft company
                </dd>
                <dt>Jun 2022 — Jan 2023</dt>
                <dd>
                  Software Engineer, CSC E-Governance Services
                  <p className="earlier">
                    I cut the time to reconcile 500,000+ records from about five
                    minutes to under ten seconds. Key-based lookups and
                    background workers kept the Electron app responsive.
                  </p>
                </dd>
                <dt>Education</dt>
                <dd>B.Tech, Guru Gobind Singh Indraprastha University</dd>
              </dl>
              <a className="textlink" href={resume} download>
                Download résumé <Download />
              </a>
            </div>
          </div>
          <div id="capabilities">
            <div className="label">Toolkit</div>
            <p>Interfaces — React, Next.js, TypeScript, Redux</p>
            <p>Performance — Lighthouse, Chrome DevTools, Core Web Vitals</p>
            <p>Quality — Jest, React Testing Library, Playwright</p>
          </div>
        </section>
        <section id="contact">
          <div>
            <div className="label">07 / 07 &nbsp; • &nbsp; Contact</div>
            <h2>
              Let’s build <em>together.</em>
            </h2>
            <p>
              Hiring a frontend engineer or planning a storefront migration? I’d
              love to hear about it.
            </p>
            <div className="actions">
              <a className="button" href="mailto:ls199575@gmail.com">
                ls199575@gmail.com <ArrowUpRight />
              </a>
              <a
                className="textlink"
                href="https://www.linkedin.com/in/lakshay-sharma-76b487131/"
              >
                LinkedIn <ArrowUpRight />
              </a>
            </div>
          </div>
          <footer className="baseline label">
            <span>© Lakshay Sharma</span>
            <a href="#hero">
              Back to top <ArrowUp size={16} />
            </a>
          </footer>
        </section>
      </main>
    </>
  );
}
