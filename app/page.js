'use client';

import { useEffect, useRef, useState } from 'react';

export default function Home() {
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [hotlineVisible, setHotlineVisible] = useState(false);

  useEffect(() => {
    setHeroLoaded(true);

    const handleScroll = () => {
      setHeaderScrolled(window.scrollY > 60);
      setHotlineVisible(window.scrollY >= 300);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // Scroll reveal
    const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const name = e.target.inputName.value.trim();
    const phone = e.target.inputPhone.value.trim();
    if (!name || !phone) { alert('Vui lòng điền đầy đủ thông tin.'); return; }
    const btn = e.target.querySelector('button[type=submit]');
    btn.textContent = '⏳ Đang xử lý...';
    btn.disabled = true;
    setTimeout(() => setFormSubmitted(true), 1200);
  };

  const scrollTo = (e, id) => {
    e.preventDefault();
    const el = document.querySelector(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* HEADER */}
      <header id="header" className={headerScrolled ? 'scrolled' : ''}>
        <div className="header-logo">
          <div className="logo-main">VINHOME <span>HẢI VÂN BAY</span></div>
          <div className="logo-sub">Vin Làng Vân · Đà Nẵng</div>
        </div>
        <div className="header-right">
          <div className="header-hotline">
            <div className="icon">📞</div>
            <span className="num">0906 291 791</span>
          </div>
          <a href="tel:0906291791" className="btn btn-gold btn-call">Gọi Ngay</a>
          <div className="hamburger" aria-label="Menu" role="button">
            <span></span><span></span><span></span>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="hero" className={heroLoaded ? 'loaded' : ''}>
        <div className="hero-bg"></div>
        <div className="hero-overlay"></div>
        <div className="hero-overlay-bottom"></div>
        <div className="hero-content">
          <div className="hero-badge">✦ Siêu Dự Án Nghỉ Dưỡng ✦</div>
          <h1 className="hero-title">VINHOME <span>HẢI VÂN BAY</span></h1>
          <p className="hero-subtitle">Vin Làng Vân – Đà Nẵng</p>
          <p className="hero-tagline">
            Siêu dự án nghỉ dưỡng <strong style={{color:'var(--gold)'}}>512ha</strong> tại Làng Vân, Đà Nẵng với vốn đầu tư{' '}
            <strong style={{color:'var(--gold)'}}>44.000 tỷ đồng</strong> — kiệt tác sinh thái biển của Tập đoàn Vingroup
          </p>
          <div className="hero-cta">
            <a href="#form-section" className="btn btn-gold" onClick={(e) => scrollTo(e, '#form-section')}>
              <span>📋</span> Đăng Ký Tư Vấn Ngay
            </a>
            <a href="tel:0906291791" className="btn btn-outline">
              <span>📞</span> 0906 291 791
            </a>
          </div>
        </div>
        <div className="hero-scroll"><div className="scroll-arrow"></div></div>
      </section>

      {/* FEATURE STRIP */}
      <div className="feature-strip">
        {[
          { icon: '🏖️', label: 'Vị trí', val: 'Làng Vân, Đà Nẵng' },
          { icon: '📐', label: 'Diện tích', val: '512 Hecta' },
          { icon: '💰', label: 'Vốn đầu tư', val: '44.000 Tỷ đồng' },
          { icon: '🏢', label: 'Chủ đầu tư', val: 'Tập đoàn Vingroup' },
        ].map((f, i) => (
          <div className="feature-item" key={i}>
            <div className="feature-item-icon">{f.icon}</div>
            <div className="feature-item-text">
              <div className="fi-label">{f.label}</div>
              <div className="fi-val">{f.val}</div>
            </div>
          </div>
        ))}
      </div>

      {/* TỔNG QUAN */}
      <section id="tongquan">
        <div className="tongquan-header reveal">
          <div className="section-label">Tổng quan dự án</div>
          <h2 className="section-title">Con Số Ấn Tượng</h2>
          <div className="gold-divider" style={{margin:'1rem auto'}}></div>
          <p className="section-subtitle">Vinhome Hải Vân Bay là siêu dự án trọng điểm quốc gia — biểu tượng mới của du lịch nghỉ dưỡng cao cấp miền Trung</p>
        </div>
        <div className="stats-grid">
          {[
            { icon: '📐', num: '512', unit: 'ha', label: 'Tổng Diện Tích', desc: 'Khu phức hợp nghỉ dưỡng lớn nhất miền Trung Việt Nam' },
            { icon: '💰', num: '44.000', unit: 'tỷ', label: 'Vốn Đầu Tư', desc: 'Cam kết đầu tư khổng lồ từ Tập đoàn Vingroup' },
            { icon: '🏢', num: 'Vingroup', unit: '', label: 'Tập Đoàn', desc: 'Thương hiệu bất động sản hàng đầu Việt Nam và Đông Nam Á', isText: true },
          ].map((s, i) => (
            <div className="stat-card reveal" key={i} style={{transitionDelay:`${0.1*(i+1)}s`}}>
              <span className="stat-icon">{s.icon}</span>
              <div className="stat-num" style={s.isText ? {fontSize:'clamp(1.8rem,3vw,2.8rem)'} : {}}>
                {s.num}{s.unit && <span className="unit">{s.unit}</span>}
              </div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-desc">{s.desc}</div>
            </div>
          ))}
        </div>
        <div className="tongquan-desc reveal">
          <p>
            Tọa lạc tại <strong>Khu Làng Vân, Phường Hòa Hiệp Bắc, Q. Liên Chiểu, TP. Đà Nẵng</strong> —
            vị trí chiến lược án ngữ chân đèo Hải Vân với tầm nhìn hướng thẳng ra Vịnh Đà Nẵng.
            Dự án được quy hoạch thành 4 phân khu biệt lập, mỗi khu mang một bản sắc riêng:
            từ biệt thự biển mặt tiền vịnh đến dinh thự cao cấp trên đảo nội khu.
          </p>
        </div>
      </section>

      {/* LỘ TRÌNH */}
      <section id="lotrinh">
        <div className="lotrinh-header reveal">
          <div className="section-label">Lộ Trình Mở Bán</div>
          <h2 className="section-title">Các Giai Đoạn Triển Khai</h2>
          <div className="gold-divider" style={{margin:'1rem auto'}}></div>
          <p className="section-subtitle">Dự án được chia thành 4 phân khu với lộ trình mở bán rõ ràng — đầu tư sớm để sở hữu vị trí đắc địa nhất</p>
        </div>
        <div className="timeline">
          {[
            { dot: '🏖️', phase: 'Giai đoạn 1 · Phân Khu 1', sub: 'Bạch Vân', title: 'BACH VÂN ESTATE', badge: '✅ Đang Mở Bán', badgeClass: 'badge-green', emoji: '🏖️', desc: <>Khu <strong>biệt thự biển mặt tiền vịnh</strong> — view trực diện biển Đông. Những căn biệt thự sang trọng nằm dọc bờ vịnh với tầm nhìn 270° ra Vịnh Đà Nẵng — tài sản hiếm có chỉ có tại Làng Vân.</> },
            { dot: '⛰️', phase: 'Giai đoạn 2 · Phân Khu 3', sub: 'Tinh Vân', title: 'TINH VÂN HAVEN', badge: '⏳ Sắp Mở Bán', badgeClass: 'badge-gold', emoji: '⛰️', desc: <>Khu <strong>nhà liền kề và shophouse ven sườn núi Hải Vân</strong> — lý tưởng cho thương mại và đầu tư. Thiên nhiên và cuộc sống hòa quyện trên triền núi hùng vĩ với khí hậu mát lành quanh năm.</> },
            { dot: '🌊', phase: 'Giai đoạn 3 · Phân Khu 2', sub: 'Vịnh Mây', title: 'VINH MÂY LAGOON', badge: '🗓 Dự kiến Q3/2026', badgeClass: 'badge-gray', emoji: '🌊', desc: <>Khu <strong>biệt thự đảo nội khu</strong> — hồ cảnh quan &amp; bãi tắm riêng. Thiết kế đảo nhân tạo với hệ thống hồ nước xanh ngắt, bãi cát trắng riêng tư — cảm giác nghỉ dưỡng quốc tế ngay tại Đà Nẵng.</> },
            { dot: '💎', phase: 'Giai đoạn 4 · Phân Khu 4', sub: 'Đảo Ngọc', title: 'ĐẢO NGỌC PENINSULA', badge: '🗓 Dự kiến Q4/2026', badgeClass: 'badge-gray', emoji: '💎', desc: <>Khu <strong>dinh thự cao cấp nhất</strong> — vị trí mũi bán đảo 3 mặt giáp biển. Đây là phân khu đỉnh cao, dành cho tầng lớp thượng lưu với sự riêng tư tuyệt đối và giá trị tài sản bền vững theo thời gian.</> },
          ].map((item, i) => (
            <div className="timeline-item reveal" key={i} style={{transitionDelay:`${0.1*i}s`}}>
              <div className="timeline-dot">{item.dot}</div>
              <div className="timeline-phase">{item.phase}</div>
              <div className="timeline-card">
                <div className="timeline-top">
                  <h3 className="timeline-title">
                    <span className="sub">{item.sub}</span>{item.title}
                  </h3>
                  <span className={`badge ${item.badgeClass}`}>{item.badge}</span>
                </div>
                <p className="timeline-desc">
                  <span className="timeline-emoji">{item.emoji}</span>{item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="timeline-cta reveal">
          <p>✨ <strong>Đăng ký sớm để được ưu tiên chọn vị trí đẹp nhất</strong> — số lượng sản phẩm có hạn trong mỗi giai đoạn. Chính sách thanh toán linh hoạt và ưu đãi đặc biệt cho khách hàng đăng ký sớm.</p>
          <a href="tel:0906291791" className="btn btn-gold"><span>📞</span> Đăng Ký Tư Vấn Ngay</a>
        </div>
      </section>

      {/* FORM */}
      <section id="form-section">
        <div className="form-wrapper">
          <div className="form-header reveal">
            <div className="section-label">Liên Hệ Tư Vấn</div>
            <h2 className="section-title">Nhận Thông Tin Mới Nhất</h2>
            <div className="gold-divider" style={{margin:'1rem auto 1.5rem'}}></div>
            <p className="section-subtitle">Đăng ký để nhận thông tin về chính sách ưu đãi và tiến độ dự án từ đội ngũ tư vấn chuyên nghiệp</p>
          </div>
          {!formSubmitted ? (
            <form className="contact-form reveal" id="contactForm" onSubmit={handleFormSubmit}>
              <div className="form-group">
                <input type="text" className="form-input" placeholder="Họ và tên đầy đủ" required name="inputName" id="inputName" />
              </div>
              <div className="form-group">
                <input type="tel" className="form-input" placeholder="Số điện thoại liên hệ" required name="inputPhone" id="inputPhone" pattern="[0-9]{9,11}" />
              </div>
              <div className="form-group">
                <select className="form-input" id="inputInterest" style={{cursor:'pointer'}}>
                  <option value="" disabled defaultValue>Bạn quan tâm phân khu nào?</option>
                  <option value="bach-van">🏖️ Bạch Vân – Biệt thự biển (Đang mở bán)</option>
                  <option value="tinh-van">⛰️ Tinh Vân – Shophouse ven núi</option>
                  <option value="vinh-may">🌊 Vịnh Mây – Biệt thự đảo nội khu</option>
                  <option value="dao-ngoc">💎 Đảo Ngọc – Dinh thự cao cấp</option>
                </select>
              </div>
              <button type="submit" className="btn btn-gold form-submit">
                <span>✉️</span> Đăng Ký Ngay — Miễn Phí
              </button>
              <p className="form-note">🔒 Thông tin của bạn được bảo mật tuyệt đối. Đội ngũ tư vấn sẽ liên hệ trong vòng <strong style={{color:'var(--gold)'}}>30 phút</strong> làm việc.</p>
            </form>
          ) : (
            <div className="form-success show">✅ <strong>Đăng ký thành công!</strong><br/>Chúng tôi sẽ liên hệ với bạn sớm nhất. Cảm ơn bạn đã tin tưởng!</div>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer id="footer">
        <div className="footer-top">
          <div className="footer-logo-wrap">
            <div className="logo-name">VINHOME <span>HẢI VÂN BAY</span></div>
            <div className="logo-tagline">Vin Làng Vân · Đà Nẵng · Est. 2025</div>
            <div className="gold-line"></div>
            <p>Siêu dự án nghỉ dưỡng 512ha tọa lạc tại vị trí chiến lược chân đèo Hải Vân — cửa ngõ thiên nhiên của Đà Nẵng. Đầu tư hôm nay, hưởng thụ mãi mãi.</p>
          </div>
          <div className="footer-contact">
            <h4>Thông Tin Liên Hệ</h4>
            <div className="contact-item">
              <div className="contact-icon">📞</div>
              <div className="contact-text"><strong>Hotline tư vấn</strong><a href="tel:0906291791" style={{color:'var(--gold)',fontWeight:600}}>0906 291 791</a></div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">✉️</div>
              <div className="contact-text"><strong>Email</strong><a href="mailto:Hoanghai.vn54@gmail.com" style={{color:'var(--text-light)'}}>Hoanghai.vn54@gmail.com</a></div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div className="contact-text"><strong>Địa chỉ dự án</strong>Khu Làng Vân, Phường Hòa Hiệp Bắc,<br/>Q. Liên Chiểu, TP. Đà Nẵng</div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-copyright">© 2026 Vinhome Hải Vân Bay – Vin Làng Vân. All Rights Reserved.</p>
          <div className="footer-disclaimer">
            <strong>Lưu ý quan trọng:</strong> Vận hành bởi: <strong>Đội ngũ Tư vấn Bất động sản Hoàng Hải</strong> — Đây là website tư vấn độc lập, không phải kênh chính thức của Vingroup. Chủ đầu tư dự án: Tập đoàn Vingroup. Thông tin, hình ảnh, các tiện ích trên website chỉ mang tính chất tương đối, phối cảnh minh họa và có thể thay đổi tùy theo điều chỉnh quy hoạch của chủ đầu tư. Khách hàng vui lòng xác nhận thông tin chính thức trực tiếp với chủ đầu tư hoặc đơn vị phân phối được ủy quyền trước khi đưa ra quyết định đầu tư.
          </div>
        </div>
      </footer>

      {/* FLOATING HOTLINE */}
      <a href="tel:0906291791" id="floating-hotline" aria-label="Gọi hotline 0906 291 791" style={{opacity: hotlineVisible ? 1 : 0, pointerEvents: hotlineVisible ? 'auto' : 'none'}}>
        <div className="fh-icon">📞</div>
        <div className="fh-text">
          <div className="fh-label">Tư Vấn Miễn Phí</div>
          <div className="fh-num">0906 291 791</div>
        </div>
      </a>
    </>
  );
}
