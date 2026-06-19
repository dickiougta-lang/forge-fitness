import { useEffect, useRef, useState } from "react";
import "./App.css";

/* ── LINE icon path ── */
const LINE_PATH = "M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.271.173-.508.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314";

/* ── Scroll fade-in ── */
function FadeIn({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.08 }
    );
    obs.observe(el);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (el.getBoundingClientRect().top < window.innerHeight) setVisible(true);
      });
    });
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`fade-in ${visible ? "visible" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}

/* ── Data ── */
const PAIN_POINTS = [
  { icon: <path d="M12 2v6m0 8v6M4.93 4.93l4.24 4.24m5.66 5.66l4.24 4.24M2 12h6m8 0h6M4.93 19.07l4.24-4.24m5.66-5.66l4.24-4.24" />, text: "坐了一整天，腰和脖子每天都在抗議" },
  { icon: <><rect x="3" y="4" width="18" height="18" rx="3" /><path d="M16 2v4M8 2v4M3 10h18" /><path d="M8 14h.01M12 14h.01M16 14h.01" /></>, text: "辦了健身房月卡，三個月去了兩次" },
  { icon: <><circle cx="12" cy="12" r="10" /><path d="M12 8v4l3 3" /></>, text: "看了 YouTube 影片自己練，不確定動作對不對" },
  { icon: <><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" /><circle cx="12" cy="17" r=".5" fill="currentColor" /></>, text: "不是不想動，是不知道從哪開始" },
];

const PLANS = [
  { icon: <path d="M12 22c-4-3.5-8-7-8-11a4 4 0 018 0 4 4 0 018 0c0 4-4 7.5-8 11z" />, title: "體態矯正", desc: "久坐圓肩、骨盆前傾、下交叉症候群——先把身體調回正確的位置", price: "NT$1,500", unit: " /堂" },
  { icon: <path d="M6.5 6.5h11M6 12h12M2 12h2m16 0h2M6.5 17.5h11M4 6.5h1m14 0h1M4 17.5h1m14 0h1" />, title: "肌力訓練", desc: "漸進式負重訓練，提升基礎肌力，讓日常生活更輕鬆", price: "NT$1,800", unit: " /堂" },
  { icon: <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />, title: "體能管理方案", badge: "12堂", desc: "三個月系統化訓練，含體態評估和飲食建議", price: "NT$18,000", unit: " /12堂", highlight: true },
];

const TESTIMONIALS = [
  { quote: "本來只是腰痛來試試看，結果練了三個月不只腰不痛了，連體態都改善很多。Alex 教練不會一直推銷課程，就是很認真在幫你調整動作，難得遇到這麼實在的教練。", name: "Chris", role: "軟體工程師" },
  { quote: "以前覺得重訓是很「兇」的事，但在這裡完全不會有壓力。教練會根據我的狀態調整強度，每次練完都覺得身體鬆很多。現在每週來已經變成一種習慣了。", name: "Amy", role: "行銷主管" },
];

const STATS = [
  { num: "6 年", label: "教學經驗" },
  { num: "200+", label: "學員" },
  { num: "ACE", label: "國際認證" },
];

/* ── Main ── */
export default function Forge() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ═══ Nav ═══ */}
      <nav className={`nav${scrolled ? " scrolled" : ""}`}>
        <div className="nav-brand"><span className="zh">鍛</span> FORGE</div>
        <div className="nav-links">
          <a href="#pain">關於</a>
          <a href="#plans">方案</a>
          <a href="#coach">教練</a>
          <a href="#contact">預約</a>
        </div>
      </nav>

      {/* ═══ Hero ═══ */}
      <section className="hero">
        <svg className="hero-deco" width="360" height="360" viewBox="0 0 360 360" fill="none" stroke="currentColor" strokeWidth="1.2" color="#E8E4DF">
          <rect x="60" y="110" width="50" height="140" rx="6" />
          <rect x="20" y="130" width="40" height="100" rx="4" />
          <rect x="250" y="110" width="50" height="140" rx="6" />
          <rect x="300" y="130" width="40" height="100" rx="4" />
          <rect x="110" y="172" width="140" height="16" rx="8" />
          <circle cx="180" cy="180" r="120" strokeDasharray="6 12" opacity="0.3" />
        </svg>
        <div className="hero-lines" />
        <div className="hero-content">
          <FadeIn>
            <h1>不用練到很壯<br /><span className="accent">但要練到不會壞</span></h1>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="hero-sub">一對一私人訓練 · 為上班族設計的體能管理</p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <a href="#contact" className="hero-cta">預約體驗課</a>
          </FadeIn>
        </div>
        <div className="hero-meta">📍 大安區 · 一對一預約制</div>
      </section>

      {/* ═══ Pain Points ═══ */}
      <section className="section" id="pain">
        <div className="container">
          <FadeIn>
            <p className="section-label">Pain Points</p>
            <h2 className="section-title">這些聽起來像你嗎？</h2>
            <div className="section-line" />
          </FadeIn>
          <div className="pain-list">
            {PAIN_POINTS.map((p, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="pain-item">
                  <div className="pain-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">{p.icon}</svg>
                  </div>
                  <span>{p.text}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Plans ═══ */}
      <section className="section" id="plans" style={{ background: "var(--bg-subtle)" }}>
        <div className="container">
          <FadeIn>
            <p className="section-label">Training Plans</p>
            <h2 className="section-title">訓練方案</h2>
            <div className="section-line" />
          </FadeIn>
          <div className="plans-grid">
            {PLANS.map((p, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="plan-card" style={p.highlight ? { borderColor: "var(--border-accent)" } : undefined}>
                  <div className="plan-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">{p.icon}</svg>
                  </div>
                  <h3>
                    {p.title}
                    {p.badge && <span style={{ display: "inline-block", marginLeft: 8, fontSize: 11, fontWeight: 500, color: "var(--accent)", verticalAlign: "middle", letterSpacing: "0.05em" }}>{p.badge}</span>}
                  </h3>
                  <p>{p.desc}</p>
                  <div className="plan-price">
                    <span className="amount">{p.price}<span className="unit">{p.unit}</span></span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Coach ═══ */}
      <section className="section" id="coach">
        <div className="container">
          <FadeIn>
            <p className="section-label">Coach</p>
            <h2 className="section-title">你的教練</h2>
            <div className="section-line" />
          </FadeIn>
          <FadeIn>
            <div className="coach-grid">
              <div className="coach-photo">
                <div className="deco-ring" />
                <div className="deco-ring2" />
              </div>
              <div>
                <h3 className="coach-name">Alex 陳</h3>
                <p className="coach-title">Certified Personal Trainer</p>
                <p className="coach-bio">台北體育大學運動科學系畢業，ACE 認證私人教練。曾任職連鎖健身房三年，2022 年獨立出來做一對一教學。不推銷、不話術，你來這裡就是好好練。</p>
                <div className="coach-stats">
                  {STATS.map((s, i) => (
                    <div key={i}>
                      <div className="stat-num">{s.num}</div>
                      <div className="stat-label">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══ Testimonials ═══ */}
      <section className="section testimonials-section" id="testimonials">
        <div className="container">
          <FadeIn>
            <p className="section-label">Testimonials</p>
            <h2 className="section-title">他們怎麼說</h2>
            <div className="section-line" />
          </FadeIn>
          <div className="testimonials-grid">
            {TESTIMONIALS.map((t, i) => (
              <FadeIn key={i} delay={i * 0.12}>
                <div className="testimonial">
                  <p className="testimonial-quote">{t.quote}</p>
                  <p className="testimonial-author">— <strong>{t.name}</strong>，{t.role}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Venue ═══ */}
      <section className="section" id="venue">
        <div className="container">
          <FadeIn>
            <p className="section-label">Studio</p>
            <h2 className="section-title">訓練空間</h2>
            <div className="section-line" />
          </FadeIn>
          <FadeIn>
            <div className="venue-grid">
              <div className="venue-img">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round"><path d="M6.5 6.5h11M6 12h12M2 12h2m16 0h2M6.5 17.5h11M4 6.5h1m14 0h1M4 17.5h1m14 0h1" /></svg>
                <span>場地實拍</span>
              </div>
              <div className="venue-img">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
                <span>器材實拍</span>
              </div>
              <div className="venue-img">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round"><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M3 9h18M9 3v18" /></svg>
                <span>環境實拍</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <div className="stripe-divider" />

      {/* ═══ CTA ═══ */}
      <section className="cta-section" id="contact">
        <div className="cta-deco" />
        <FadeIn><h2>你的第一堂體驗課，免費</h2></FadeIn>
        <FadeIn delay={0.1}><p className="sub">不綁約、不推銷，來試試看合不合適。</p></FadeIn>
        <FadeIn delay={0.2}>
          <a href="https://line.me/R/ti/p/@883uwzsg" className="line-btn" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d={LINE_PATH} /></svg>
            LINE 預約體驗
          </a>
        </FadeIn>
      </section>

      {/* ═══ Footer ═══ */}
      <footer className="footer">
        <p className="footer-brand"><span className="zh">鍛</span> FORGE — 私人教練工作室</p>
        <p>台北市大安區 · 一對一預約制</p>
        <p style={{ marginTop: 8 }}>© 2025 All rights reserved.</p>
      </footer>
    </>
  );
}
