import { useState, useCallback } from 'react';
import { KaraokeProvider, useKaraoke } from './contexts/KaraokeContext';
import Navbar from './components/Navbar';
import SongCard from './components/SongCard';
import QueueSidebar from './components/QueueSidebar';
import PlayerBar from './components/PlayerBar';
import YouTubePlayer from './components/YouTubePlayer';
import MicControl from './components/MicControl';
import SongActionPopup from './components/SongActionPopup';
import { IoSearchOutline, IoMusicalNotes, IoTrendingUpOutline, IoChevronDownOutline } from 'react-icons/io5';
import './index.css';

function AppContent() {
  const {
    searchResults,
    searchLoading,
    currentSong,
    searchYouTube,
    playNow,
    addToQueue,
  } = useKaraoke();

  const [activeTab, setActiveTab] = useState('home');
  const [queueOpen, setQueueOpen] = useState(false);
  const [heroSearch, setHeroSearch] = useState('');
  const [popupSong, setPopupSong] = useState(null);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    if (heroSearch.trim()) {
      searchYouTube(heroSearch);
      setActiveTab('search');
    }
  };

  // Handle song click - show popup if something is playing, otherwise play directly
  const handleSongClick = useCallback((song) => {
    if (currentSong) {
      // A song is currently playing/loaded, show popup
      setPopupSong(song);
    } else {
      // No song playing, play directly and go to player
      playNow(song);
      setActiveTab('player');
    }
  }, [currentSong, playNow]);

  const handlePopupPlayNow = useCallback((song) => {
    playNow(song);
    setPopupSong(null);
    setActiveTab('player');
  }, [playNow]);

  const handlePopupAddToQueue = useCallback((song) => {
    addToQueue(song);
    setPopupSong(null);
  }, [addToQueue]);

  const popularCategories = [
    'Nhạc Trẻ', 'Bolero', 'Nhạc Trịnh', 'Rap Việt',
    'US-UK', 'K-Pop', 'Nhạc Hoa', 'Nhạc Cách Mạng',
    'EDM', 'Jazz', 'Ballad', 'Rock',
  ];

  const trendingSongs = [
    'Nơi Này Có Anh', 'Chúng Ta Của Hiện Tại', 'Hoa Nở Không Màu',
    'Bước Qua Đời Nhau', 'Có Chàng Trai Viết Lên Cây',
    'Ánh Sao Và Bầu Trời', 'Em Của Ngày Hôm Qua',
  ];

  const decodeHTML = (html) => {
    const txt = document.createElement('textarea');
    txt.innerHTML = html;
    return txt.value;
  };

  return (
    <div className="app">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="main-layout">
        <div className={`main-content ${queueOpen ? 'with-queue' : ''} ${activeTab === 'player' ? 'player-mode' : ''}`}>
          {/* HOME TAB */}
          {activeTab === 'home' && (
            <>
              <div className="home-hero">
                <div className="hero-bg-gradient"></div>
                <div className="hero-content">
                  <h1 className="hero-title">
                    Hát Karaoke<br />
                    <span className="gradient-text">Ngay Tại Nhà</span>
                  </h1>
                  <p className="hero-subtitle">
                    Trải nghiệm hát karaoke chuyên nghiệp với hiệu ứng echo, reverb, bass
                    và hàng triệu bài hát từ YouTube.
                  </p>
                  <form className="hero-search" onSubmit={handleHeroSearch}>
                    <input
                      type="text"
                      className="hero-search-input"
                      placeholder="Tìm bài hát karaoke..."
                      value={heroSearch}
                      onChange={(e) => setHeroSearch(e.target.value)}
                    />
                    <button type="submit" className="hero-search-btn">
                      <IoSearchOutline /> Tìm kiếm
                    </button>
                  </form>
                </div>
                <div className="hero-notes">
                  {['🎵', '🎶', '🎤', '🎵', '🎶', '🎤', '🎵', '🎶'].map((note, i) => (
                    <span
                      key={i}
                      className="hero-note"
                      style={{
                        left: `${10 + Math.random() * 80}%`,
                        animationDelay: `${i * 0.8}s`,
                        animationDuration: `${4 + Math.random() * 4}s`,
                        fontSize: `${1.5 + Math.random() * 2}rem`,
                      }}
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>

              {/* Category chips */}
              <div className="category-section">
                <h2 className="section-title">
                  <IoTrendingUpOutline className="title-icon" />
                  Thể loại phổ biến
                </h2>
                <div className="category-chips">
                  {popularCategories.map((cat) => (
                    <button
                      key={cat}
                      className="category-chip"
                      onClick={() => {
                        searchYouTube(cat);
                        setActiveTab('search');
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Trending songs */}
              <div className="category-section">
                <h2 className="section-title">
                  <IoMusicalNotes className="title-icon" />
                  Bài hát thịnh hành
                </h2>
                <div className="category-chips">
                  {trendingSongs.map((song) => (
                    <button
                      key={song}
                      className="category-chip"
                      onClick={() => {
                        searchYouTube(song);
                        setActiveTab('search');
                      }}
                    >
                      🎤 {song}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* SEARCH TAB */}
          {activeTab === 'search' && (
            <div className="search-section">
              <h2 className="section-title">
                <IoSearchOutline className="title-icon" />
                Kết quả tìm kiếm
                {searchResults.length > 0 && (
                  <span style={{
                    fontSize: '0.85rem',
                    color: 'var(--text-muted)',
                    fontWeight: 400,
                  }}>
                    ({searchResults.length} kết quả)
                  </span>
                )}
              </h2>

              {searchLoading ? (
                <div className="loading-spinner">
                  <div className="spinner"></div>
                </div>
              ) : searchResults.length === 0 ? (
                <div style={{
                  textAlign: 'center',
                  padding: '80px 20px',
                  color: 'var(--text-muted)',
                }}>
                  <div style={{ fontSize: '4rem', marginBottom: '16px', opacity: 0.3 }}>🔍</div>
                  <p style={{ fontSize: '1.1rem', fontWeight: 500 }}>
                    Tìm kiếm bài hát karaoke yêu thích
                  </p>
                  <p style={{ fontSize: '0.85rem', marginTop: '8px', opacity: 0.6 }}>
                    Nhập tên bài hát hoặc ca sĩ vào ô tìm kiếm
                  </p>
                </div>
              ) : (
                <div className="search-results-grid">
                  {searchResults.map((song) => (
                    <SongCard key={song.id} song={song} onSongClick={handleSongClick} />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* PLAYER TAB - Full Screen */}
          {activeTab === 'player' && (
            <div className="player-fullscreen">
              {currentSong && (
                <div className="player-fullscreen-header">
                  <button
                    className="player-back-btn"
                    onClick={() => setActiveTab('search')}
                  >
                    <IoChevronDownOutline />
                    <span>Quay lại</span>
                  </button>
                  <div className="player-fullscreen-now-playing">
                    <span className="now-playing-badge">Đang phát</span>
                    <span className="player-fullscreen-title">
                      {decodeHTML(currentSong.title)}
                    </span>
                  </div>
                </div>
              )}

              <div className="player-fullscreen-video">
                <YouTubePlayer />
              </div>

              <div className="player-fullscreen-controls">
                <MicControl />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Song Action Popup */}
      <SongActionPopup
        song={popupSong}
        onPlayNow={handlePopupPlayNow}
        onAddToQueue={handlePopupAddToQueue}
        onClose={() => setPopupSong(null)}
      />

      <QueueSidebar isOpen={queueOpen} onClose={() => setQueueOpen(false)} />
      <PlayerBar
        queueOpen={queueOpen}
        onToggleQueue={() => setQueueOpen(!queueOpen)}
        onGoToPlayer={() => setActiveTab('player')}
      />
    </div>
  );
}

export default function App() {
  return (
    <KaraokeProvider>
      <AppContent />
    </KaraokeProvider>
  );
}
