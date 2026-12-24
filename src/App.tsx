import { useEffect, useState } from 'react';
import { GAMES, GameInfo } from './data/games';

export function App() {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(() => {
    const hash = window.location.hash.replace('#', '');
    return GAMES.some((g) => g.slug === hash) ? hash : null;
  });
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeGame: GameInfo | undefined = GAMES.find((g) => g.slug === selectedSlug);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      setSelectedSlug(GAMES.some((g) => g.slug === hash) ? hash : null);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (lightboxIndex === null || !activeGame) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((i) => (i === null ? null : (i + 1) % activeGame.screenshots.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((i) =>
          i === null ? null : (i - 1 + activeGame.screenshots.length) % activeGame.screenshots.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, activeGame]);

  const openGame = (slug: string) => {
    window.location.hash = slug;
    setSelectedSlug(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = () => {
    window.location.hash = '';
    setSelectedSlug(null);
    setLightboxIndex(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className="topbar">
        <div className="container topbar-inner">
          <a
            href="#top"
            className="brand"
            onClick={(e) => {
              e.preventDefault();
              goHome();
            }}
          >
            <span className="brand-badge">A</span>
            <span>ARC017</span>
          </a>
          <nav className="nav-links" aria-label="Điều hướng chính">
            <button type="button" onClick={goHome}>
              Trang chủ
            </button>
            {activeGame ? (
              <>
                <a href="#intro">Giới thiệu</a>
                <a href="#screenshots">Hình ảnh</a>
                <a href="#downloads" className="nav-cta">
                  Tải xuống
                </a>
              </>
            ) : (
              <button type="button" className="nav-cta" onClick={() => openGame(GAMES[0].slug)}>
                Xem dự án
              </button>
            )}
          </nav>
        </div>
      </header>

      {!activeGame ? (
        <main>
          <section className="home-hero">
            <div className="container">
              <p className="home-kicker">ARC017 · DỰ ÁN GAME TIẾNG VIỆT</p>
              <h1>Kho Lưu Trữ Bản Việt Hóa Arc017</h1>
              <p className="lead">
                Nơi tổng hợp thông tin, ảnh chụp màn hình và liên kết tải xuống cho các dự án
                Việt hóa Visual Novel &amp; RPG được dịch trực tiếp từ nguyên tác tiếng Nhật.
              </p>
            </div>
          </section>

          <section className="catalog-section">
            <div className="container">
              <div className="section-bar">
                <h2>Danh sách dự án</h2>
                <span className="count-pill">{GAMES.length} dự án</span>
              </div>

              <div className="game-grid">
                {GAMES.map((game) => (
                  <button
                    key={game.slug}
                    type="button"
                    className="game-card"
                    onClick={() => openGame(game.slug)}
                  >
                    <div className="game-card-media">
                      <img src={game.coverImage} alt={game.title} loading="lazy" />
                      <span className="game-card-badge">{game.status}</span>
                    </div>
                    <div className="game-card-body">
                      <div className="game-card-meta">
                        <span>{game.developer}</span>
                        <span>•</span>
                        <span>VNDB {game.vndbId}</span>
                      </div>
                      <h3 className="game-card-title">{game.title}</h3>
                      <p className="game-card-sub">{game.subtitle}</p>
                      <div className="game-card-footer">
                        <span>{game.releaseDate}</span>
                        <span>Xem chi tiết →</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>
        </main>
      ) : (
        <main>
          <section className="detail-hero">
            <div className="container detail-hero-grid">
              <div>
                <button type="button" className="back-btn" onClick={goHome}>
                  ← Tất cả dự án
                </button>
                <p className="detail-kicker">ARC017 · DỰ ÁN GAME TIẾNG VIỆT</p>
                <h1>{activeGame.title}</h1>
                <p className="detail-subtitle">{activeGame.subtitle}</p>
                <div className="hero-actions">
                  <a className="btn-gold" href="#downloads">
                    Tải xuống ↓
                  </a>
                  <a className="btn-outline" href="#intro">
                    Giới thiệu dự án
                  </a>
                </div>
              </div>
              <figure className="hero-cover">
                <img src={activeGame.coverImage} alt={`Ảnh bìa ${activeGame.title}`} />
              </figure>
            </div>
          </section>

          <section id="intro" className="paper-band">
            <div className="container">
              <h2 className="section-heading">Giới thiệu</h2>
              <div className="intro-layout">
                <div className="intro-copy">
                  <h3>Tóm tắt nội dung</h3>
                  {activeGame.summary.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}

                  <h3>Nội dung bao gồm trong bản Việt hóa</h3>
                  <ul className="includes-list">
                    {activeGame.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <h3>Thẻ thể loại (VNDB)</h3>
                  <div className="tag-list">
                    {activeGame.tags.map((tag) => (
                      <span key={tag} className="tag-chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <aside className="info-card">
                  <h3>Thông tin bản Việt hóa</h3>
                  <table className="info-table">
                    <tbody>
                      <tr>
                        <th>Tựa gốc</th>
                        <td>Fate/Empire of Dirt</td>
                      </tr>
                      <tr>
                        <th>Nhà phát triển</th>
                        <td>{activeGame.developer}</td>
                      </tr>
                      <tr>
                        <th>Phát hành gốc</th>
                        <td>{activeGame.releaseDate}</td>
                      </tr>
                      <tr>
                        <th>Thời lượng</th>
                        <td>{activeGame.duration}</td>
                      </tr>
                      <tr>
                        <th>Nền tảng</th>
                        <td>{activeGame.platform}</td>
                      </tr>
                      <tr>
                        <th>Ngôn ngữ gốc</th>
                        <td>{activeGame.originalLanguage}</td>
                      </tr>
                      <tr>
                        <th>Phiên bản</th>
                        <td>{activeGame.viVersion}</td>
                      </tr>
                      <tr>
                        <th>Tiến độ</th>
                        <td>
                          <span className="status-ok">{activeGame.status}</span>
                        </td>
                      </tr>
                      <tr>
                        <th>Dữ liệu gốc</th>
                        <td>
                          <a
                            className="vndb-link"
                            href={activeGame.vndbUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            VNDB {activeGame.vndbId} ↗
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </aside>
              </div>
            </div>
          </section>

          <section id="screenshots" className="dark-band">
            <div className="container">
              <h2 className="section-heading">Hình ảnh trong game</h2>
              <p className="gallery-hint">Chọn ảnh để xem kích thước lớn.</p>
              <div className="screenshot-grid">
                {activeGame.screenshots.map((shot, idx) => (
                  <button
                    key={shot.src}
                    type="button"
                    className="shot-btn"
                    onClick={() => setLightboxIndex(idx)}
                  >
                    <img src={shot.src} alt={shot.caption} loading="lazy" />
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section id="downloads" className="download-band">
            <div className="container">
              <h2 className="section-heading">Tải xuống</h2>
              {activeGame.downloadLinks.map((dl) => (
                <div key={dl.label} className="download-box">
                  <div>
                    <h3>{dl.label}</h3>
                    <p>{dl.note}</p>
                  </div>
                  {dl.url ? (
                    <a className="btn-gold" href={dl.url} target="_blank" rel="noopener noreferrer">
                      Tải về ngay ↓
                    </a>
                  ) : (
                    <button type="button" className="btn-pending" disabled>
                      Sắp cập nhật link tải
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section id="guide" className="paper-band">
            <div className="container">
              <h2 className="section-heading">Hướng dẫn &amp; Lưu ý</h2>
              <div className="guide-list">
                {activeGame.guideSteps.map((step, idx) => (
                  <details key={step.title} className="guide-item" open={idx === 0}>
                    <summary>{step.title}</summary>
                    <p>{step.content}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </main>
      )}

      {activeGame && lightboxIndex !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIndex(null)}
        >
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-bar">
              <span>{activeGame.screenshots[lightboxIndex].caption}</span>
              <button type="button" onClick={() => setLightboxIndex(null)}>
                Đóng ×
              </button>
            </div>
            <img
              src={activeGame.screenshots[lightboxIndex].src}
              alt={activeGame.screenshots[lightboxIndex].caption}
            />
            <div className="lightbox-nav">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + activeGame.screenshots.length) %
                      activeGame.screenshots.length
                  )
                }
              >
                ← Trước
              </button>
              <span>
                {lightboxIndex + 1} / {activeGame.screenshots.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % activeGame.screenshots.length)
                }
              >
                Tiếp →
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>Arc017 · Dự án game Tiếng Việt</span>
          <span>Thông tin game tham chiếu từ VNDB ({GAMES[0].vndbId})</span>
        </div>
      </footer>
    </>
  );
}
