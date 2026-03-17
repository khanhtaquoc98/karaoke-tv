import { useState } from 'react';
import { KaraokeProvider, useKaraoke } from './contexts/KaraokeContext';
import Navbar from './components/Navbar';
import SongCard from './components/SongCard';
import QueueSidebar from './components/QueueSidebar';
import PlayerBar from './components/PlayerBar';
import YouTubePlayer from './components/YouTubePlayer';
import AudioSettings from './components/AudioSettings';
import MicControl from './components/MicControl';
import { IoSearchOutline, IoMusicalNotes, IoTrendingUpOutline } from 'react-icons/io5';
import './index.css';

function AppContent() {
  const {
    searchResults,
    searchLoading,
    currentSong,
    searchYouTube,
  } = useKaraoke();

  const [activeTab, setActiveTab] = useState('home');
  const [queueOpen, setQueueOpen] = useState(false);
  const [heroSearch, setHeroSearch] = useState('');

  const handleHeroSearch = (e) => {
    e.preventDefault();
    if (heroSearch.trim()) {
      searchYouTube(heroSearch);
      setActiveTab('search');
    }
  };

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
        <div className={`main-content ${queueOpen ? 'with-queue' : ''}`}>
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
                    <SongCard key={song.id} song={song} />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* PLAYER TAB */}
          {activeTab === 'player' && (
            <>
              {currentSong && (
                <div className="now-playing-info">
                  <span className="now-playing-badge">Đang phát</span>
                  <span className="now-playing-title">
                    {decodeHTML(currentSong.title)}
                  </span>
                </div>
              )}

              <YouTubePlayer />

              <MicControl />
            </>
          )}

          {/* SETTINGS TAB */}
          {activeTab === 'settings' && (
            <>
              <h2 className="section-title" style={{ marginBottom: '24px' }}>
                ⚙️ Cài đặt âm thanh
              </h2>
              <MicControl />
              <AudioSettings />

              <div style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                padding: '24px',
                marginTop: '20px',
              }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '16px' }}>
                  📖 Hướng dẫn sử dụng
                </h3>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                  <p><strong>🎤 Echo:</strong> Tạo tiếng vang giống karaoke chuyên nghiệp. Tăng để có hiệu ứng karaoke mạnh hơn.</p>
                  <p><strong>🔊 Bass:</strong> Tăng âm trầm giúp giọng hát ấm hơn, đầy đặn hơn.</p>
                  <p><strong>🎵 Treble:</strong> Tăng âm cao giúp giọng hát sáng hơn, rõ ràng hơn.</p>
                  <p><strong>🏛️ Reverb:</strong> Tạo hiệu ứng không gian phòng hát, nghe như hát trong phòng karaoke thật.</p>
                  <p><strong>⏱️ Music Delay:</strong> Trễ nhạc YouTube để đồng bộ với mic. Nếu bạn nghe nhạc trước và tiếng mic sau, hãy tăng giá trị này.</p>
                  <p><strong>🎼 Pitch:</strong> Tăng/giảm tone bài hát để phù hợp với giọng của bạn.</p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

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
