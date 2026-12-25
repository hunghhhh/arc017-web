import { useEffect, useMemo, useState } from 'react';
import { GAMES, GameInfo } from './data/games';

function getInitialSlug(): string | null {
  const params = new URLSearchParams(window.location.search);
  const q = params.get('game');
  if (q && GAMES.some((g) => g.slug === q)) return q;
  return null;
}

export function App() {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(getInitialSlug);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [selectedTag, setSelectedTag] = useState<string>('ALL');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'newest' | 'title'>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const activeGame: GameInfo | undefined = GAMES.find((g) => g.slug === selectedSlug);

  const allStatuses = useMemo(
    () => Array.from(new Set(GAMES.map((g) => g.status))),
    []
  );

  const allPlatforms = useMemo(
    () => Array.from(new Set(GAMES.map((g) => g.platform))),
    []
  );

  const allTags = useMemo(
    () => Array.from(new Set(GAMES.flatMap((g) => g.tags))),
    []
  );

  const filteredGames = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = GAMES.filter((game) => {
      if (selectedStatus !== 'ALL' && game.status !== selectedStatus) return false;
      if (selectedPlatform !== 'ALL' && game.platform !== selectedPlatform) return false;
      if (selectedTag !== 'ALL' && !game.tags.includes(selectedTag)) return false;
      if (!q) return true;
      const haystack = [
        game.title,
        game.originalTitle,
        game.subtitle,
        game.developer,
        game.sourceLabel,
        ...game.tags,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
    if (sortBy === 'title') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [searchQuery, selectedStatus, selectedPlatform, selectedTag, sortBy]);

  const hasActiveFilter =
    searchQuery.trim() !== '' ||
    selectedStatus !== 'ALL' ||
    selectedPlatform !== 'ALL' ||
    selectedTag !== 'ALL';

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedStatus('ALL');
    setSelectedPlatform('ALL');
    setSelectedTag('ALL');
  };

  useEffect(() => {
    const onPopState = () => {
      setSelectedSlug(getInitialSlug());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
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
    const url = new URL(window.location.href);
    url.searchParams.set('game', slug);
    url.hash = '';
    window.history.pushState({}, '', url);
    setSelectedSlug(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = () => {
    const url = new URL(window.location.href);
    url.searchParams.delete('game');
    url.hash = '';
    window.history.pushState({}, '', url);
    setSelectedSlug(null);
    setLightboxIndex(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="container topbar-inner">
          <button type="button" className="brand brand-btn" onClick={goHome}>
            <img className="brand-logo" src="./img/logo.png" alt="KyoBackside" />
            <span>KyoBackside</span>
          </button>
          <nav className="nav-links" aria-label="Điều hướng chính">
            <button type="button" onClick={goHome}>
              Trang chủ
            </button>
            {activeGame ? (
              <>
                <button type="button" onClick={() => scrollToSection('intro')}>
                  Giới thiệu
                </button>
                <button type="button" onClick={() => scrollToSection('screenshots')}>
                  Hình ảnh
                </button>
                <button
                  type="button"
                  className="nav-cta"
                  onClick={() => scrollToSection('downloads')}
                >
                  Tải xuống
                </button>
              </>
            ) : (
              <button type="button" className="nav-cta" onClick={() => scrollToSection('catalog')}>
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
              <p className="home-kicker">KYOBACKSIDE · DỰ ÁN GAME TIẾNG VIỆT</p>
              <h1>Kho Lưu Trữ Bản Việt Hóa KyoBackside</h1>
            </div>
          </section>

          <section id="catalog" className="catalog-section">
            <div className="container">
              {/* Search bar + Sort + View mode */}
              <div className="catalog-controls-panel">
                <div className="catalog-toolbar">
                  <div className="search-wrap">
                    <svg
                      className="search-icon"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      aria-hidden="true"
                    >
                      <circle cx="11" cy="11" r="8" />
                      <path d="m21 21-4.3-4.3" />
                    </svg>
                    <input
                      type="search"
                      className="search-input"
                      placeholder="Tìm theo tên game, nhà phát triển, tag..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      aria-label="Tìm kiếm dự án"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        className="search-clear"
                        onClick={() => setSearchQuery('')}
                        aria-label="Xóa từ khóa"
                      >
                        ×
                      </button>
                    )}
                  </div>

                  <select
                    className="sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as 'newest' | 'title')}
                    aria-label="Sắp xếp"
                  >
                    <option value="newest">Mới cập nhật</option>
                    <option value="title">Tên A–Z</option>
                  </select>

                  <div className="view-switch" role="group" aria-label="Chế độ hiển thị">
                    <button
                      type="button"
                      className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                      onClick={() => setViewMode('grid')}
                      aria-pressed={viewMode === 'grid'}
                    >
                      Lưới
                    </button>
                    <button
                      type="button"
                      className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                      onClick={() => setViewMode('list')}
                      aria-pressed={viewMode === 'list'}
                    >
                      Danh sách
                    </button>
                  </div>
                </div>

                {/* Inline Filter Rows underneath search bar */}
                <div className="filter-rows">
                  <div className="filter-row">
                    <span className="filter-row-label">Thể loại</span>
                    <div className="filter-pills">
                      <button
                        type="button"
                        className={`filter-pill ${selectedTag === 'ALL' ? 'active' : ''}`}
                        onClick={() => setSelectedTag('ALL')}
                      >
                        Tất cả
                      </button>
                      {allTags.map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          className={`filter-pill ${selectedTag === tag ? 'active' : ''}`}
                          onClick={() => setSelectedTag(selectedTag === tag ? 'ALL' : tag)}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="filter-row-split">
                    <div className="filter-row">
                      <span className="filter-row-label">Nền tảng</span>
                      <div className="filter-pills">
                        <button
                          type="button"
                          className={`filter-pill ${selectedPlatform === 'ALL' ? 'active' : ''}`}
                          onClick={() => setSelectedPlatform('ALL')}
                        >
                          Tất cả
                        </button>
                        {allPlatforms.map((pf) => (
                          <button
                            key={pf}
                            type="button"
                            className={`filter-pill ${selectedPlatform === pf ? 'active' : ''}`}
                            onClick={() =>
                              setSelectedPlatform(selectedPlatform === pf ? 'ALL' : pf)
                            }
                          >
                            {pf}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="filter-row">
                      <span className="filter-row-label">Trạng thái</span>
                      <div className="filter-pills">
                        <button
                          type="button"
                          className={`filter-pill ${selectedStatus === 'ALL' ? 'active' : ''}`}
                          onClick={() => setSelectedStatus('ALL')}
                        >
                          Tất cả
                        </button>
                        {allStatuses.map((st) => (
                          <button
                            key={st}
                            type="button"
                            className={`filter-pill ${selectedStatus === st ? 'active' : ''}`}
                            onClick={() => setSelectedStatus(selectedStatus === st ? 'ALL' : st)}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="section-bar">
                <h2>Danh sách dự án</h2>
                <div className="section-bar-right">
                  {hasActiveFilter && (
                    <button type="button" className="reset-btn" onClick={resetFilters}>
                      Xóa bộ lọc
                    </button>
                  )}
                  <span className="count-pill">
                    {filteredGames.length} / {GAMES.length} dự án
                  </span>
                </div>
              </div>

              {filteredGames.length === 0 ? (
                <div className="empty-state">
                  <p>Không tìm thấy dự án nào khớp với bộ lọc hiện tại.</p>
                  <button type="button" className="btn-outline" onClick={resetFilters}>
                    Đặt lại bộ lọc
                  </button>
                </div>
              ) : viewMode === 'list' ? (
                <div className="game-list">
                  {filteredGames.map((game) => (
                    <button
                      key={game.slug}
                      type="button"
                      className="game-list-row"
                      onClick={() => openGame(game.slug)}
                    >
                      <img
                        className="list-thumb"
                        src={game.coverImage}
                        alt={game.title}
                        loading="lazy"
                      />
                      <div className="list-info">
                        <div className="game-card-meta">
                          <span>{game.developer}</span>
                          <span>•</span>
                          <span>{game.releaseDate}</span>
                          <span>•</span>
                          <span className={game.isWip ? 'list-status list-status-wip' : 'list-status'}>
                            {game.status}
                          </span>
                        </div>
                        <h3 className="list-title">{game.title}</h3>
                        <p className="list-sub">{game.subtitle}</p>
                      </div>
                      <span className="list-action">Chi tiết →</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div
                  className={
                    filteredGames.length === 1 ? 'game-grid game-grid-single' : 'game-grid'
                  }
                >
                  {filteredGames.map((game) => (
                    <button
                      key={game.slug}
                      type="button"
                      className="game-card"
                      onClick={() => openGame(game.slug)}
                    >
                      <div className="game-card-media">
                        <img src={game.coverImage} alt={game.title} loading="lazy" />
                        <span
                          className={`game-card-badge ${game.isWip ? 'game-card-badge-wip' : ''}`}
                        >
                          {game.status}
                        </span>
                      </div>
                      <div className="game-card-body">
                        <div className="game-card-meta">
                          <span>{game.developer}</span>
                          <span>•</span>
                          <span>{game.sourceLabel}</span>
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
              )}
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
                <p className="detail-kicker">KYOBACKSIDE · DỰ ÁN GAME TIẾNG VIỆT</p>
                <h1>{activeGame.title}</h1>
                <p className="detail-subtitle">{activeGame.subtitle}</p>
                <div className="hero-actions">
                  <button
                    type="button"
                    className="btn-gold"
                    onClick={() => scrollToSection('downloads')}
                  >
                    Tải xuống ↓
                  </button>
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => scrollToSection('intro')}
                  >
                    Giới thiệu dự án
                  </button>
                </div>
              </div>
              <figure
                className={`hero-cover ${activeGame.detailCoverPortrait ? 'hero-cover-portrait' : ''}`}
              >
                <img
                  src={activeGame.detailCoverImage ?? activeGame.coverImage}
                  alt={`Ảnh bìa ${activeGame.title}`}
                />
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

                  <h3>Nội dung bao gồm</h3>
                  <ul className="includes-list">
                    {activeGame.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <h3>Thẻ thể loại</h3>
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
                        <td>{activeGame.originalTitle}</td>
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
                          <span className={activeGame.isWip ? 'status-wip' : 'status-ok'}>
                            {activeGame.status}
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <th>Dữ liệu gốc</th>
                        <td>
                          <a
                            className="vndb-link"
                            href={activeGame.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {activeGame.sourceLabel} ↗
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
              <div className="download-panel">
                {activeGame.downloadLinks.map((dl) => (
                  <div key={dl.label} className="download-box">
                    <div>
                      <h3>{dl.label}</h3>
                      <p>{dl.note}</p>
                    </div>
                    {dl.url ? (
                      <a
                        className="btn-gold"
                        href={dl.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Tải về ngay ↓
                      </a>
                    ) : (
                      <button type="button" className="btn-pending" disabled>
                        Sắp cập nhật link tải
                      </button>
                    )}
                  </div>
                ))}

                <div className="install-box">
                  <h3>Hướng dẫn cài đặt</h3>
                  <p>{activeGame.installGuide}</p>
                </div>
              </div>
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

      <footer className="site-quote-footer">
        <div className="container">
          <p className="site-quote">
            “Even if everything has to come to an end, the small, ordinary moments we cherished are what make eternity real.”
          </p>
        </div>
      </footer>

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
    </div>
  );
}
