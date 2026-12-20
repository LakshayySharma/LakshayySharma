"use client";

import { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ChartNoAxesColumn,
  Check,
  CodeXml,
  CreditCard,
  Tags,
  Monitor,
  Server,
  Shirt,
  Smartphone,
  ShoppingBag,
  Wallet,
} from "lucide-react";

const funnel = [
  {
    action: "Add to cart",
    event: "add_to_cart",
    shoppers: 1000,
    insight: "Start with the 1,000 shoppers who added an item. How many went on to checkout?",
  },
  {
    action: "Start checkout",
    event: "begin_checkout",
    shoppers: 620,
    insight: "380 shoppers left before checkout. Test whether making delivery costs visible in the cart helps more people continue.",
  },
  {
    action: "Purchase",
    event: "purchase",
    shoppers: 480,
    insight: "140 shoppers started checkout but didn’t buy. Compare completion rates with and without the saved wallet.",
  },
];

export function Analytics() {
  const [step, setStep] = useState(1);
  const current = funnel[step];
  return (
    <div className="exhibit analytics">
      <div className="exhibit-head">
        <span>Checkout funnel</span>
        <span>Sample data</span>
      </div>
      <div className="funnel" role="group" aria-label="Explore a checkout event">
        {funnel.map(({ action, shoppers }, index) => (
          <button
            key={action}
            type="button"
            onClick={() => setStep(index)}
            aria-pressed={index === step}
          >
            <span>{action}</span>
            <i style={{ width: (shoppers / funnel[0].shoppers) * 100 + "%" }} />
            <b>{shoppers.toLocaleString("en-US")}</b>
          </button>
        ))}
      </div>
      <small>Select a step to follow its event</small>
      <div aria-live="polite" aria-atomic="true">
        <div className="event-flow" key={current.event} aria-hidden>
          <span><CodeXml />dataLayer</span><i />
          <span><Tags />GTM</span><i />
          <span><ChartNoAxesColumn />GA4</span>
        </div>
        <code>event: <strong>{current.event}</strong></code>
        <p>{current.insight}</p>
      </div>
    </div>
  );
}

function Switch({
  choices,
  select,
  value,
  label,
}: {
  choices: string[];
  select: (index: number) => void;
  value: number;
  label: string;
}) {
  return (
    <div className="switch" role="group" aria-label={label}>
      {choices.map((choice, index) => (
        <button
          type="button"
          key={choice}
          aria-pressed={value === index}
          onClick={() => select(index)}
        >
          {choice}
        </button>
      ))}
    </div>
  );
}

export function Storefront() {
  const [mode, setMode] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const tilt = useTransform(scrollYProgress, [0, 1], [38, 0]);
  const shift = useTransform(scrollYProgress, [0, 1], [95, 0]);
  return (
    <div className="exhibit" ref={ref}>
      <div className="exhibit-head">
        <span>Rendering</span>
        <Switch
          choices={["Server", "Client"]}
          value={mode}
          select={setMode}
          label="Highlight rendering responsibility"
        />
      </div>
      <motion.div
        className={"store " + (mode ? "client" : "server")}
        style={
          reduce ? {} : { rotateX: tilt, y: shift, transformPerspective: 800 }
        }
      >
        <div className="store-nav">
          <span>•••</span> &nbsp; / product <ShoppingBag size={16} />
        </div>
        <div className="product">
          <div className="static-part">
            <Shirt strokeWidth={1} />
          </div>
          <div className="product-info">
            <div className="static-part">
              <strong>Oxford shirt</strong>
              <i />
              <i />
            </div>
            <div className="live-part">
              <div>S &nbsp; M &nbsp; L</div>
              <b>Add to bag +</b>
            </div>
          </div>
        </div>
      </motion.div>
      <div className="explain" aria-live="polite">
        {mode ? <Monitor /> : <Server />}
        <div>
          <strong>{mode ? "Interactive controls" : "Product content"}</strong>
          <p>
            {mode
              ? "The browser handles size selection and cart updates."
              : "The server can render the image and description without shipping their component code to the browser."}
          </p>
        </div>
      </div>
      <small>Illustrative product page</small>
    </div>
  );
}

const before =
  "M0 144 L26 120 43 96 65 70 86 24 88 144 110 112 134 91 156 51 174 24 176 144 204 113 230 81 244 53 262 24 264 144 284 120 304 90 331 48 350 24 352 144 390 100 420 65";
const after =
  "M0 144 L26 138 43 142 65 130 86 135 88 135 110 127 134 133 156 128 174 131 176 131 204 136 230 129 244 133 262 132 264 132 284 136 304 126 331 130 350 127 352 127 390 132 420 129";

export function Stability() {
  const ref = useRef<HTMLDivElement>(null);
  const [manual, setManual] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const reveal = useTransform(scrollYProgress, [0, 0.75], [0.1, 1]);
  const showBefore = manual === 0;
  return (
    <div className="exhibit" ref={ref}>
      <div className="exhibit-head">
        <span>Memory use</span>
        <Switch
          label="Compare memory use"
          choices={["Before", "After"]}
          value={manual ?? 1}
          select={setManual}
        />
      </div>
      <svg className="trace" viewBox="0 0 420 170" aria-hidden>
        {[24, 64, 104, 144].map((y) => (
          <path
            key={y}
            d={"M0 " + y + "h420"}
            stroke="#ffe3bc29"
            strokeDasharray="3 5"
          />
        ))}
        {showBefore ? (
          <g fill="#ff9268">
            <path d={before} fill="none" stroke="#fb8557" strokeWidth="2" />
            {[86, 174, 262, 350].map((x) => (
              <circle key={x} cx={x} cy="24" r="4" />
            ))}
          </g>
        ) : (
          <g fill="none" stroke="#ffdaab" strokeWidth="3">
            {manual === null && !reduce ? (
              <motion.path d={after} style={{ pathLength: reveal }} />
            ) : (
              <path d={after} />
            )}
          </g>
        )}
      </svg>
      <div className="trace-key">
        <span>{showBefore ? "● Restart" : "Stable memory use"}</span>
        <span>Time →</span>
      </div>
      <div className="explain" aria-live="polite">
        <div>
          <strong>
            {manual === 0 ? "Every 30 minutes" : "Almost none in a sprint"}
          </strong>
          <p>
            {manual === 0
              ? "Memory climbed until a pod restarted. The cycle repeated."
              : "After the refactor, the application could run through a sprint with barely any restarts."}
          </p>
        </div>
      </div>
      <small>Illustration of the pattern, not recorded telemetry</small>
    </div>
  );
}

export function Scores() {
  const [device, setDevice] = useState(0);
  const [a, b] = device ? [28, 55] : [36, 70];
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const desktop = useTransform(scrollYProgress, [0.15, 1], [0.36, 0.7]);
  const mobile = useTransform(scrollYProgress, [0.15, 1], [0.28, 0.55]);
  const reduce = useReducedMotion();
  return (
    <div className="exhibit" ref={ref}>
      <div className="exhibit-head">
        <span>Performance</span>
        <Switch
          label="Compare device scores"
          choices={["Desktop", "Mobile"]}
          value={device}
          select={setDevice}
        />
      </div>
      <div className="dial" aria-hidden>
        <svg viewBox="0 0 240 130">
          <path
            d="M12 120 A108 108 0 0 1 228 120"
            stroke="#ffffff14"
            strokeWidth="14"
            fill="none"
          />
          <motion.path
            d="M12 120 A108 108 0 0 1 228 120"
            stroke="#ffab73"
            strokeWidth="14"
            fill="none"
            style={{ pathLength: reduce ? b / 100 : device ? mobile : desktop }}
          />
          <path
            d="M12 120 A108 108 0 0 1 228 120"
            pathLength="100"
            stroke="#ac5336"
            strokeDasharray={a + " 100"}
            strokeWidth="14"
            fill="none"
          />
        </svg>
        <div>
          {device ? <Smartphone /> : <Monitor />}
          <strong>+{b - a}</strong>points
        </div>
      </div>
      <div className="results" aria-live="polite">
        <span>
          Desktop <b>36 → 70</b>
        </span>
        <span>
          Mobile <b>28 → 55</b>
        </span>
      </div>
    </div>
  );
}

export function Checkout() {
  const [saved, setSaved] = useState(0);
  return (
    <div className="exhibit checkout">
      <div className="exhibit-head">
        <span>Checkout</span>
        <Switch
          label="Example checkout flow"
          choices={["Manual", "Wallet"]}
          value={saved}
          select={setSaved}
        />
      </div>
      <div className="wallet" aria-live="polite">
        {saved ? (
          <>
            <Wallet />
            <span>Saved address &amp; card</span>
            <Check />
          </>
        ) : (
          <>
            <CreditCard />
            <span>Enter address and payment details</span>
          </>
        )}
      </div>
      <div className="fields" aria-hidden>
        {saved ? (
          <b>Ready for review ✓</b>
        ) : (
          <>
            <i />
            <i />
            <i />
          </>
        )}
      </div>
      <small>Illustrative flow for a returning shopper</small>
    </div>
  );
}
