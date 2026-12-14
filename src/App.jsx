import { useEffect, useMemo, useRef, useState } from "react";
import {
  FaApple,
  FaBookOpen,
  FaCheck,
  FaChevronLeft,
  FaChevronRight,
  FaEnvelope,
  FaGooglePlay,
  FaHouse,
  FaPlane,
  FaShieldHeart,
} from "react-icons/fa6";
import {
  landingCopy,
  licensesCopy,
  privacyCopy,
  supportCopy,
  termsCopy,
} from "./siteData.js";

const base = import.meta.env.BASE_URL;
const asset = (path) => `${base}${path.replace(/^\//, "")}`;
const page = (path = "") => `${base}${path}`;
const appStoreUrl = "https://apps.apple.com/us/app/canduckgo/id6791206205";
const googlePlayUrl =
  "https://play.google.com/store/apps/details?id=com.canduckgo.game&pcampaignid=web_share";

function useLanguage() {
  const initial = new URLSearchParams(window.location.search).get("lang");
  const [lang, setLang] = useState(initial === "en" ? "en" : "zh");

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-Hant-HK" : "en";
  }, [lang]);

  return [lang, () => setLang((value) => (value === "zh" ? "en" : "zh"))];
}

function Brand({ compact = false }) {
  return (
    <span
      className={`brand ${compact ? "brand--compact" : ""}`}
      aria-label="廣得好 CanDuckGo"
    >
      <span className="brand__zh display-font">
        <span>廣</span>
        <span>得</span>
        <span>好</span>
      </span>
      <span className="brand__en">CanDuckGo</span>
    </span>
  );
}

function LanguageButton({ lang, onToggle }) {
  return (
    <button
      type="button"
      className="pill-button lang-button"
      onClick={onToggle}
      aria-label={lang === "zh" ? "Switch to English" : "切換至繁體中文"}
    >
      {lang === "zh" ? "EN" : "中"}
    </button>
  );
}

function Voxel({ model, anim, className = "", label }) {
  return (
    <voxel-prop
      model={model}
      anim={anim}
      class={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : "true"}
    />
  );
}

function LandingNav({ t, lang, toggleLang }) {
  return (
    <nav className="site-nav" aria-label="Primary navigation">
      <a href="#top" className="brand-link">
        <Brand />
      </a>
      <div className="nav-links">
        <a href="#features">{t.navFeatures}</a>
        <a href="#map">{t.navMap}</a>
        <a href="#parents">{t.navParents}</a>
        <a href="#faq">FAQ</a>
      </div>
      <LanguageButton lang={lang} onToggle={toggleLang} />
      <a className="cta-button nav-cta" href="#stores">
        {t.navCta}
      </a>
    </nav>
  );
}

function StoreBadges({ t }) {
  return (
    <div className="store-badges" aria-label={t.storeBadgesLabel}>
      <a
        className="store-badge store-badge--link"
        href={appStoreUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={t.appStoreAria}
      >
        <FaApple aria-hidden="true" />
        <span>
          <small>Download on the</small>
          <strong>App Store</strong>
        </span>
      </a>
      <a
        className="store-badge store-badge--link"
        href={googlePlayUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={t.googlePlayAria}
      >
        <FaGooglePlay aria-hidden="true" />
        <span>
          <small>GET IT ON</small>
          <strong>Google Play</strong>
        </span>
      </a>
    </div>
  );
}

function Hero({ t }) {
  return (
    <>
      <header id="top" className="hero">
        <div className="pixel-cloud pixel-cloud--one" />
        <div className="pixel-cloud pixel-cloud--two" />
        <div className="pixel-cloud pixel-cloud--three" />
        <span className="twinkle twinkle--one" />
        <span className="twinkle twinkle--two" />
        <div className="hero__copy reveal">
          <Voxel model="shootingstar" className="hero__star" />
          <p className="kicker">{t.heroKicker}</p>
          <h1 className="hero-logo display-font">
            <span>廣</span>
            <span>得</span>
            <span>好</span>
          </h1>
          <p className="hero-wordmark">CanDuckGo</p>
          <p className="hero-sub">{t.heroSub}</p>
          <div className="trust-chips">
            <span>
              <FaCheck />
              {t.chipFree}
            </span>
            <span>
              <FaCheck />
              {t.chipNoAds}
            </span>
            <span>
              <FaCheck />
              {t.chipOffline}
            </span>
          </div>
          <p id="stores" className="soon-label">
            {t.badgeSoonTop}
          </p>
          <StoreBadges t={t} />
        </div>
        <div className="hero__visual reveal reveal--delay">
          <div className="screenshot-frame hero-frame">
            <img
              src={asset("assets/screens/02-map.png")}
              alt="CanDuckGo theme-island learning map"
            />
          </div>
        </div>
        <Voxel
          model="duck"
          anim="idle"
          className="hero__duck"
          label="CanDuckGo voxel duck mascot"
        />
      </header>
      <div className="pixel-grass" />
      <div className="pixel-earth" />
    </>
  );
}

const featureHighlightImages = [
  "assets/features/word-cards.webp?v=1",
  "assets/features/map-games.webp?v=1",
  "assets/features/practice-modes.webp?v=2",
  "assets/features/look-practice.webp?v=1",
  "assets/features/read-aloud.webp?v=2",
  null,
  "assets/features/learner-profiles.webp?v=2",
  "assets/features/growing-map.webp?v=2",
];

const parentReportFeatureIndex = featureHighlightImages.indexOf(null);

const parentReportImages = [
  "assets/features/parent-report-overview.webp?v=2",
  "assets/features/parent-report-skills.webp?v=2",
  "assets/features/parent-report-progress.webp?v=2",
];

const featureModalImages = featureHighlightImages.map((image, index) =>
  index === parentReportFeatureIndex ? parentReportImages[0] : image,
);

function ParentReportGallery({ t }) {
  const [activeReport, setActiveReport] = useState(0);
  const showReport = (offset) => {
    setActiveReport(
      (current) =>
        (current + offset + parentReportImages.length) % parentReportImages.length,
    );
  };

  return (
    <figure className="parent-report-gallery">
      <img
        src={asset(parentReportImages[activeReport])}
        alt={t.parentReportCaptions[activeReport]}
        loading="lazy"
      />
      <button
        type="button"
        className="parent-report-gallery__nav parent-report-gallery__nav--previous"
        onClick={(event) => {
          event.stopPropagation();
          showReport(-1);
        }}
        aria-label={t.parentReportPrevious}
      >
        <FaChevronLeft aria-hidden="true" />
      </button>
      <button
        type="button"
        className="parent-report-gallery__nav parent-report-gallery__nav--next"
        onClick={(event) => {
          event.stopPropagation();
          showReport(1);
        }}
        aria-label={t.parentReportNext}
      >
        <FaChevronRight aria-hidden="true" />
      </button>
      <figcaption>
        <span>{t.parentReportCaptions[activeReport]}</span>
        <span className="parent-report-gallery__dots" aria-hidden="true">
          {parentReportImages.map((image, index) => (
            <i className={index === activeReport ? "is-active" : ""} key={image} />
          ))}
        </span>
      </figcaption>
    </figure>
  );
}

function FeatureModal({ t, activeFeature, onChange, onClose }) {
  const closeButtonRef = useRef(null);
  const featureCount = t.featureHighlights.length;
  const [title, body, imageAlt] = t.featureHighlights[activeFeature];
  const showFeature = (offset) => {
    onChange((activeFeature + offset + featureCount) % featureCount);
  };

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") showFeature(-1);
      if (event.key === "ArrowRight") showFeature(1);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  });

  return (
    <div className="feature-modal" onMouseDown={onClose}>
      <div
        className="feature-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="feature-modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="feature-modal__close"
          onClick={onClose}
          aria-label={t.featureModalClose}
          ref={closeButtonRef}
        >
          ×
        </button>
        <button
          type="button"
          className="feature-modal__nav feature-modal__nav--previous"
          onClick={() => showFeature(-1)}
          aria-label={t.featureModalPrevious}
        >
          <FaChevronLeft aria-hidden="true" />
        </button>
        <div className="feature-modal__image">
          <img src={asset(featureModalImages[activeFeature])} alt={imageAlt} />
        </div>
        <div className="feature-modal__copy">
          <span className="feature-modal__count">
            {activeFeature + 1} / {featureCount}
          </span>
          <h2 id="feature-modal-title">{title}</h2>
          <p>{body}</p>
        </div>
        <button
          type="button"
          className="feature-modal__nav feature-modal__nav--next"
          onClick={() => showFeature(1)}
          aria-label={t.featureModalNext}
        >
          <FaChevronRight aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function Belief({ t }) {
  const stats = [
    ["4", t.stat1],
    ["300", t.stat2],
    ["100+", t.stat3],
    ["7", t.stat4],
  ];
  return (
    <section className="belief section-pad">
      <div className="belief__grid reveal-on-scroll">
        <div className="duck-card">
          <Voxel model="duck" anim="cheer" label="Cheering CanDuckGo mascot" />
          <span className="twinkle" />
          <p>{t.spinHint}</p>
        </div>
        <div>
          <p className="kicker kicker--gold">{t.beliefKicker}</p>
          <h2>{t.beliefTitle}</h2>
          <p className="section-copy">{t.beliefBody}</p>
          <div className="stats">
            {stats.map(([number, label], index) => (
              <div key={label}>
                <strong className={`accent-${index + 1}`}>{number}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Features({ t }) {
  const [activeFeature, setActiveFeature] = useState(null);
  const featureTriggerRef = useRef(null);
  const openFeature = (index, trigger) => {
    featureTriggerRef.current = trigger;
    setActiveFeature(index);
  };
  const closeFeature = () => {
    setActiveFeature(null);
    requestAnimationFrame(() => featureTriggerRef.current?.focus());
  };

  return (
    <section id="features" className="features section-pad">
      <div className="section-shell">
        <div className="section-heading">
          <p className="kicker">{t.featKicker}</p>
          <h2>{t.featTitle}</h2>
          <p>{t.featBody}</p>
        </div>
        <ol className="feature-loop" aria-label={t.featureLoopLabel}>
          {t.featureLoopSteps.map((step, index) => (
            <li key={step}>
              <span>{index + 1}</span>
              <strong>{step}</strong>
            </li>
          ))}
        </ol>
        <article className="feature-main reveal-on-scroll">
          <div className="feature-main__copy">
            <div className="voxel-icon voxel-icon--mint">
              <Voxel model="brush" />
            </div>
            <h3>{t.f1Title}</h3>
            <p>{t.f1Body}</p>
          </div>
          <div className="feature-main__image">
            <img
              src={asset("assets/screens/07-trace-step.png")}
              alt="CanDuckGo stroke tracing lesson"
            />
          </div>
        </article>
        <div className="feature-highlight-grid">
          {t.featureHighlights.map(([title, body, imageAlt], index) => {
            return (
              <article className="feature-highlight-card reveal-on-scroll" key={title}>
                <div className="feature-highlight-card__media">
                  {index === parentReportFeatureIndex ? (
                    <ParentReportGallery t={t} />
                  ) : (
                    <img
                      src={asset(featureHighlightImages[index])}
                      alt={imageAlt}
                      loading="lazy"
                    />
                  )}
                </div>
                <div className="feature-highlight-card__copy">
                  <div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                </div>
                <button
                  type="button"
                  className="feature-highlight-card__open"
                  onClick={(event) => openFeature(index, event.currentTarget)}
                  aria-label={`${t.featureModalOpen}: ${title}`}
                />
              </article>
            );
          })}
        </div>
        <p className="feature-compatibility">{t.featureCompatibility}</p>
      </div>
      {activeFeature !== null && (
        <FeatureModal
          t={t}
          activeFeature={activeFeature}
          onChange={setActiveFeature}
          onClose={closeFeature}
        />
      )}
    </section>
  );
}

function LearningMap({ t }) {
  return (
    <section id="map" className="learning-map section-pad">
      <div className="map-cloud map-cloud--one" />
      <div className="map-cloud map-cloud--two" />
      <div className="section-shell">
        <div className="section-heading section-heading--light">
          <p className="kicker">{t.mapKicker}</p>
          <h2>{t.mapTitle}</h2>
          <p>{t.mapBody}</p>
        </div>
        <div className="stage-grid">
          {t.stages.map(([badge, title, body], i) => (
            <article className={`stage-card stage-card--${i + 1}`} key={i}>
              <Voxel model={`medal${i + 1}`} />
              <span className="stage-badge display-font">{badge}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
        <p className="themes-label">{t.themesLabel}</p>
        <div className="theme-chips">
          {t.themes.map((theme) => (
            <span className="display-font" key={theme}>
              {theme}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Screenshots({ t }) {
  const stripRef = useRef(null);
  const [scrollState, setScrollState] = useState({
    canScrollLeft: false,
    canScrollRight: false,
  });
  const files = [
    "01-title",
    "02-map",
    "03-stickers",
    "04-sticker-modal",
    "05-levels",
    "06-trace-demo",
    "07-trace-step",
    "08-report",
  ];

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return undefined;

    const updateScrollState = () => {
      const maxScrollLeft = strip.scrollWidth - strip.clientWidth;
      const edgeTolerance = 20;
      setScrollState({
        canScrollLeft: strip.scrollLeft > edgeTolerance,
        canScrollRight: strip.scrollLeft < maxScrollLeft - edgeTolerance,
      });
    };

    updateScrollState();
    strip.addEventListener("scroll", updateScrollState, { passive: true });
    const resizeObserver = new ResizeObserver(updateScrollState);
    resizeObserver.observe(strip);

    return () => {
      strip.removeEventListener("scroll", updateScrollState);
      resizeObserver.disconnect();
    };
  }, []);

  const scrollScreenshots = (direction) => {
    const strip = stripRef.current;
    const card = strip?.querySelector("figure");
    if (!strip || !card) return;

    const gap = Number.parseFloat(getComputedStyle(strip).columnGap) || 26;
    strip.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: "smooth",
    });
  };

  return (
    <section className="screens section-pad">
      <div className="section-heading">
        <p className="kicker">{t.shotsKicker}</p>
        <h2>{t.shotsTitle}</h2>
      </div>
      <div className="shot-carousel">
        <div className="shot-strip" ref={stripRef}>
          {files.map((file, i) => (
            <figure key={file}>
              <div>
                <img
                  src={asset(`assets/screens/${file}.png`)}
                  alt={`${t.shotCaps[i]} — CanDuckGo game screenshot`}
                  loading="lazy"
                />
              </div>
              <figcaption>{t.shotCaps[i]}</figcaption>
            </figure>
          ))}
        </div>
        {scrollState.canScrollLeft && (
          <button
            type="button"
            className="shot-nav shot-nav--previous"
            aria-label={t.shotsPrevious}
            onClick={() => scrollScreenshots(-1)}
          >
            <FaChevronLeft aria-hidden="true" />
          </button>
        )}
        {scrollState.canScrollRight && (
          <button
            type="button"
            className="shot-nav shot-nav--next"
            aria-label={t.shotsNext}
            onClick={() => scrollScreenshots(1)}
          >
            <FaChevronRight aria-hidden="true" />
          </button>
        )}
      </div>
    </section>
  );
}

const parentIcons = [FaShieldHeart, FaHouse, FaPlane, FaBookOpen];
function Parents({ t }) {
  return (
    <section id="parents" className="parents section-pad">
      <div className="parents__grid">
        <div>
          <p className="kicker kicker--gold">{t.parentKicker}</p>
          <h2>{t.parentTitle}</h2>
          <div className="parent-list">
            {t.parents.map(([title, body], i) => {
              const Icon = parentIcons[i];
              return (
                <article key={title}>
                  <span>
                    <Icon aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
        <figure className="report-card">
          <div className="screenshot-frame">
            <img
              src={asset("assets/screens/08-report.png")}
              alt="CanDuckGo parent learning report"
              loading="lazy"
            />
          </div>
          <figcaption>{t.parentCaption}</figcaption>
        </figure>
      </div>
    </section>
  );
}

function Pricing({ t }) {
  return (
    <section className="pricing section-pad">
      <article className="price-card">
        <span className="price-tag">{t.priceKicker}</span>
        <p className="price">HK$0</p>
        <h2>{t.priceTitle}</h2>
        <p>{t.priceBody}</p>
        <div>
          {t.priceChips.map((chip) => (
            <span key={chip}>
              <FaCheck />
              {chip}
            </span>
          ))}
        </div>
      </article>
    </section>
  );
}

function FAQ({ t }) {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="faq section-pad">
      <div className="section-shell">
        <div className="section-heading">
          <p className="kicker">FAQ</p>
          <h2>{t.faqTitle}</h2>
        </div>
        <div className="faq-list">
          {t.faqs.map(([question, answer], index) => (
            <article className={open === index ? "is-open" : ""} key={question}>
              <button
                type="button"
                onClick={() => setOpen(open === index ? -1 : index)}
                aria-expanded={open === index}
              >
                <span>{open === index ? "−" : "+"}</span>
                {question}
              </button>
              {open === index && <p>{answer}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer({ t }) {
  return (
    <footer className="footer">
      <div className="footer__main">
        <Voxel model="duck" anim="cheer" label="Cheering CanDuckGo mascot" />
        <div>
          <h2>{t.footTitle}</h2>
          <p>{t.footSub}</p>
          <a className="cta-button" href="#stores">
            {t.footCta}
          </a>
          <nav aria-label="Footer">
            <a href={page("support/")}>{t.footSupport}</a>
            <a href={page("privacy/")}>{t.footPrivacy}</a>
            <a href={page("terms/")}>{t.footTerms}</a>
            <a href={page("licenses/")}>{t.footLicenses}</a>
          </nav>
        </div>
      </div>
      <div className="footer__meta">
        <Brand compact />
        <ul className="footer__credits">
          {t.footCredits.map((credit) => (
            <li key={credit}>{credit}</li>
          ))}
        </ul>
        <p className="footer__copyright">© 2026 WHITE CORNERSTONE PTY LTD</p>
      </div>
    </footer>
  );
}

function LandingPage() {
  const [lang, toggleLang] = useLanguage();
  const t = landingCopy[lang];
  useEffect(() => {
    document.title =
      lang === "zh"
        ? "廣得好 CanDuckGo — 廣東話筆劃學習遊戲"
        : "CanDuckGo — Learn traditional Chinese in Cantonese";
  }, [lang]);
  return (
    <div className="site">
      <LandingNav t={t} lang={lang} toggleLang={toggleLang} />
      <Hero t={t} />
      <Belief t={t} />
      <Features t={t} />
      <LearningMap t={t} />
      <Screenshots t={t} />
      <Parents t={t} />
      <Pricing t={t} />
      <FAQ t={t} />
      <Footer t={t} />
    </div>
  );
}

function SubpageNav({ t, lang, toggleLang }) {
  return (
    <nav className="sub-nav">
      <a href={page()}>
        <Brand />
      </a>
      <a className="back-button" href={page()}>
        <span aria-hidden="true">←</span>
        {t.back}
      </a>
      <LanguageButton lang={lang} onToggle={toggleLang} />
    </nav>
  );
}

function LegalPage({ kind }) {
  const [lang, toggleLang] = useLanguage();
  const data = kind === "privacy" ? privacyCopy : kind === "terms" ? termsCopy : licensesCopy;
  const t = data[lang];
  useEffect(() => {
    document.title = `${t.title} — 廣得好 CanDuckGo`;
  }, [t.title]);
  return (
    <div className="subpage">
      <SubpageNav t={t} lang={lang} toggleLang={toggleLang} />
      <main className="legal-main">
        <h1>{t.title}</h1>
        <p className="updated">{t.updated}</p>
        {t.summary && <div className="legal-summary">{t.summary}</div>}
        {t.download && (
          <div className="legal-downloads">
            <a className="cta-button" href={asset("licenses/canduckgo-stroke-data.zip")} download>
              {t.download}
            </a>
            <a href={asset("licenses/ALL-THIRD-PARTY-LICENSES.txt")}>{t.plainText}</a>
          </div>
        )}
        {t.sections.map(([heading, body]) => (
          <section className="legal-card" key={heading}>
            <h2>{heading}</h2>
            <p>{body}</p>
          </section>
        ))}
        <p className="contact-line">
          {t.contactLine}{" "}
          <a href="mailto:support@canduckgo.com">support@canduckgo.com</a>
        </p>
      </main>
    </div>
  );
}

function SupportPage() {
  const [lang, toggleLang] = useLanguage();
  const t = supportCopy[lang];
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: 0,
    message: "",
  });
  useEffect(() => {
    document.title = `${t.title} — 廣得好 CanDuckGo`;
  }, [t.title]);
  const set = (key) => (event) =>
    setForm((old) => ({ ...old, [key]: event.target.value }));
  const send = (event) => {
    event.preventDefault();
    const subject = `[CanDuckGo Support] ${t.topics[form.topic]}${form.name ? ` — ${form.name}` : ""}`;
    const body = `${form.message}\n\n—\n${form.name}${form.email ? ` <${form.email}>` : ""}`;
    window.location.href = `mailto:support@canduckgo.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  return (
    <div className="subpage">
      <SubpageNav t={t} lang={lang} toggleLang={toggleLang} />
      <main className="support-main">
        <h1>{t.title}</h1>
        <p className="support-intro">{t.intro}</p>
        <p className="support-operator">{t.operator}</p>
        <div className="support-links">
          <a href={`${page()}#faq`}>
          <strong>{t.faqTitle}</strong>
            <span>{t.faqBody}</span>
          </a>
          <a href="mailto:support@canduckgo.com">
          <strong>{t.emailTitle}</strong>
            <span>support@canduckgo.com</span>
          </a>
        </div>
        <form onSubmit={send} className="support-form">
          <h2>{t.formTitle}</h2>
          <p>{t.formNote}</p>
          <div className="form-grid">
            <label>
              {t.fName}
              <input
                value={form.name}
                onChange={set("name")}
                placeholder={t.fNamePh}
              />
            </label>
            <label>
              {t.fEmail}
              <input
                type="email"
                value={form.email}
                onChange={set("email")}
                placeholder={t.fEmailPh}
              />
            </label>
          </div>
          <label>
            {t.fTopic}
            <select value={form.topic} onChange={set("topic")}>
              {t.topics.map((topic, i) => (
                <option value={i} key={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t.fMsg}
            <textarea
              required
              value={form.message}
              onChange={set("message")}
              placeholder={t.fMsgPh}
              rows="6"
            />
          </label>
          <button className="cta-button" type="submit">
            <FaEnvelope />
            {t.fSend}
          </button>
        </form>
        <p className="contact-line">
          {t.links} <a href={page("privacy/")}>{t.privacyLink}</a> ·{" "}
          <a href={page("terms/")}>{t.termsLink}</a>
        </p>
      </main>
    </div>
  );
}

export function App() {
  const route = useMemo(
    () => window.location.pathname.replace(/\/+$/, "").split("/").pop(),
    [],
  );
  if (route === "privacy") return <LegalPage kind="privacy" />;
  if (route === "terms") return <LegalPage kind="terms" />;
  if (route === "licenses") return <LegalPage kind="licenses" />;
  if (route === "support") return <SupportPage />;
  return <LandingPage />;
}
