"use client";

import { useEffect, useMemo, useState } from "react";

const slides = [
  {
    image: "/assets/environment-reception.svg",
    alt: "高端宠物洗护店前厅接待区",
    number: "01",
    title: "前厅接待区",
    copy: "木质前台、弧形灯带和中式格栅，让到店第一分钟就安静下来。",
  },
  {
    image: "/assets/environment-spa.svg",
    alt: "高端宠物洗护店 SPA 洗护区",
    number: "02",
    title: "SPA 洗护区",
    copy: "独立浴缸、玻璃隔断和低压吹护动线，兼顾洁净与安全感。",
  },
  {
    image: "/assets/environment-grooming.svg",
    alt: "高端宠物洗护店美容造型区",
    number: "03",
    title: "美容造型区",
    copy: "专业美容台、圆形镜面与收纳墙，适合精修造型和护理记录。",
  },
];

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [minDate, setMinDate] = useState("");
  const [formNote, setFormNote] = useState("");

  const todaySlots = useMemo(() => ["10:30", "14:00", "17:30"].join(" / "), []);

  useEffect(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    setMinDate(`${yyyy}-${mm}-${dd}`);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, []);

  function showSlide(index) {
    setActiveSlide((index + slides.length) % slides.length);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = data.get("name") || "家长";
    setFormNote(`${name}，预约信息已收到，我们会在 15 分钟内电话确认。`);
    form.reset();
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="爪爪日光首页">
          <span className="brand-mark">P</span>
          <span>爪爪日光</span>
        </a>
        <nav className="site-nav" aria-label="主导航">
          <a href="#services">服务</a>
          <a href="#pricing">价格</a>
          <a href="#gallery">作品</a>
          <a href="#location">门店</a>
          <a href="#booking">预约</a>
        </nav>
        <a className="nav-action" href="tel:4008876620">
          400-887-6620
        </a>
      </header>

      <main id="top">
        <section className="hero" aria-label="爪爪日光宠物洗护店">
          <div
            className="hero-media"
            role="img"
            aria-label="一只洗护后披着毛巾的狗狗"
          />
          <div className="hero-overlay" />
          <div className="hero-content">
            <p className="eyebrow">猫狗洗护 / 美容造型 / SPA 护理</p>
            <h1>爪爪日光宠物洗护店</h1>
            <p className="hero-copy">
              给毛孩子一次安静、干净、被温柔照看的洗护体验。独立洗护间、低敏用品、全程可视。
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#booking">
                立即预约
              </a>
              <a className="secondary-button" href="#pricing">
                查看套餐
              </a>
            </div>
          </div>
          <div className="hero-panel" aria-label="今日服务状态">
            <span>今日可约</span>
            <strong>{todaySlots}</strong>
          </div>
        </section>

        <section className="section intro">
          <div>
            <p className="section-kicker">CARE FIRST</p>
            <h2>洗得干净，也要让它安心。</h2>
          </div>
          <p>
            我们把每一次洗护拆成皮肤检查、梳毛、洗浴、吹干、修整和回访记录。怕水、胆小、年纪大的宠物都会被单独安排更慢的节奏。
          </p>
        </section>

        <section className="section services" id="services">
          <div className="section-heading">
            <p className="section-kicker">SERVICES</p>
            <h2>常用服务</h2>
          </div>
          <div className="service-grid">
            <article className="service-card">
              <span className="service-icon">洗</span>
              <h3>基础洗护</h3>
              <p>深层清洁、耳眼清理、指甲修剪、脚底毛修整和香氛护理。</p>
            </article>
            <article className="service-card">
              <span className="service-icon">剪</span>
              <h3>美容造型</h3>
              <p>按犬种、毛量和生活习惯设计造型，保留可爱也方便日常打理。</p>
            </article>
            <article className="service-card">
              <span className="service-icon">护</span>
              <h3>皮毛护理</h3>
              <p>针对换毛、打结、干燥和敏感皮肤，使用低刺激护理产品。</p>
            </article>
            <article className="service-card">
              <span className="service-icon">猫</span>
              <h3>猫咪专场</h3>
              <p>预约制静音时段，减少等待和陌生宠物接触，降低紧张感。</p>
            </article>
          </div>
        </section>

        <section className="split-band" id="pricing">
          <div className="price-copy">
            <p className="section-kicker">PACKAGES</p>
            <h2>清晰的套餐，不临时加价。</h2>
            <p>
              到店后先确认体型、毛量和皮肤状态，价格透明记录在预约单里。
            </p>
          </div>
          <div className="price-list" aria-label="洗护套餐价格">
            <div className="price-row">
              <span>小型犬基础洗护</span>
              <strong>¥98 起</strong>
            </div>
            <div className="price-row">
              <span>中大型犬深层洗护</span>
              <strong>¥168 起</strong>
            </div>
            <div className="price-row">
              <span>猫咪低压洗护</span>
              <strong>¥188 起</strong>
            </div>
            <div className="price-row">
              <span>美容造型套餐</span>
              <strong>¥238 起</strong>
            </div>
          </div>
        </section>

        <section className="section process">
          <div className="section-heading">
            <p className="section-kicker">FLOW</p>
            <h2>护理流程</h2>
          </div>
          <ol className="timeline">
            <li>
              <span>01</span>
              <strong>到店评估</strong>
              <p>检查皮肤、毛结和情绪状态。</p>
            </li>
            <li>
              <span>02</span>
              <strong>温和洗护</strong>
              <p>按毛发和皮肤选择用品。</p>
            </li>
            <li>
              <span>03</span>
              <strong>低压吹干</strong>
              <p>分段吹干，减少噪音刺激。</p>
            </li>
            <li>
              <span>04</span>
              <strong>护理记录</strong>
              <p>发送照片和下次护理建议。</p>
            </li>
          </ol>
        </section>

        <section className="gallery-band" id="gallery">
          <div className="section-heading">
            <p className="section-kicker">ENVIRONMENT</p>
            <h2>高端店内环境</h2>
          </div>
          <div
            className="environment-carousel"
            aria-roledescription="carousel"
            aria-label="店内环境轮播图"
          >
            <div
              className="carousel-track"
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {slides.map((slide, index) => (
                <article
                  className={`carousel-slide ${
                    index === activeSlide ? "is-active" : ""
                  }`}
                  key={slide.title}
                >
                  <img src={slide.image} alt={slide.alt} />
                  <div className="slide-caption">
                    <span>{slide.number}</span>
                    <h3>{slide.title}</h3>
                    <p>{slide.copy}</p>
                  </div>
                </article>
              ))}
            </div>
            <button
              className="carousel-button carousel-prev"
              type="button"
              aria-label="上一张"
              onClick={() => showSlide(activeSlide - 1)}
            >
              ‹
            </button>
            <button
              className="carousel-button carousel-next"
              type="button"
              aria-label="下一张"
              onClick={() => showSlide(activeSlide + 1)}
            >
              ›
            </button>
            <div className="carousel-dots" role="tablist" aria-label="选择环境图片">
              {slides.map((slide, index) => (
                <button
                  className={index === activeSlide ? "is-active" : ""}
                  type="button"
                  aria-label={`查看${slide.title}`}
                  key={slide.title}
                  onClick={() => showSlide(index)}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="section reviews">
          <div className="reviews-heading">
            <p className="section-kicker">REVIEWS</p>
            <h2>客户评价</h2>
          </div>
          <article className="quote-card">
            <p>
              “我家狗很怕吹风，这次洗完没有发抖，回家还一直睡得很香。”
            </p>
            <span>豆豆家长 / 柯基</span>
          </article>
          <article className="quote-card">
            <p>
              “猫咪专场很安心，洗前会说明每一步，洗后照片也拍得特别清楚。”
            </p>
            <span>小梨家长 / 银渐层</span>
          </article>
        </section>

        <section className="location-band" id="location">
          <div className="location-copy">
            <p className="section-kicker">LOCATION</p>
            <h2>门店位置</h2>
            <p>
              上海市浦东新区花木路 800 号，靠近世纪公园与海桐路，带毛孩子到店很方便。
            </p>
            <div className="location-details" aria-label="门店地址信息">
              <span>爪爪日光宠物洗护店</span>
              <strong>上海市浦东新区花木路 800 号</strong>
              <a href="tel:4008876620">联系电话：400-887-6620</a>
              <em>营业时间：10:00-20:00</em>
            </div>
          </div>
          <div
            className="map-card"
            aria-label="上海市浦东新区花木路 800 号门店地图"
          >
            <img
              src="/assets/store-map.svg"
              alt="花木路 800 号宠物店位置地图，标记爪爪日光宠物洗护店"
            />
          </div>
        </section>

        <section className="booking-band" id="booking">
          <div className="booking-copy">
            <p className="section-kicker">BOOKING</p>
            <h2>预约一次舒服的洗护</h2>
            <p>营业时间 10:00-20:00，上海市浦东新区花木路 800 号。</p>
          </div>
          <form className="booking-form" onSubmit={handleSubmit}>
            <label>
              家长姓名
              <input type="text" name="name" placeholder="例如：陈小姐" required />
            </label>
            <label>
              宠物类型
              <select name="pet" required>
                <option value="">请选择</option>
                <option>小型犬</option>
                <option>中大型犬</option>
                <option>猫咪</option>
              </select>
            </label>
            <label>
              预约日期
              <input type="date" name="date" min={minDate} required />
            </label>
            <label>
              联系电话
              <input type="tel" name="phone" placeholder="手机号" required />
            </label>
            <button type="submit">提交预约</button>
            <p className="form-note" aria-live="polite">
              {formNote}
            </p>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <span>爪爪日光宠物洗护店</span>
        <span>微信预约：PawSunCare</span>
        <span>上海市浦东新区花木路 800 号</span>
      </footer>
    </>
  );
}
