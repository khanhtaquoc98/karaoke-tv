import { useState, useEffect } from 'react';
import { useKaraoke } from '../contexts/KaraokeContext';
import { IoSearchOutline } from 'react-icons/io5';

export default function Navbar({ activeTab, setActiveTab }) {
  const { searchYouTube } = useKaraoke();
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      searchYouTube(searchQuery);
      setActiveTab('search');
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-left">
        <div className="nav-logo" onClick={() => setActiveTab('home')}>
          🎤 KaraokeTV
        </div>
        <div className="nav-links">
          <span
            className={`nav-link ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => setActiveTab('home')}
          >
            Trang chủ
          </span>
          <span
            className={`nav-link ${activeTab === 'search' ? 'active' : ''}`}
            onClick={() => setActiveTab('search')}
          >
            Tìm kiếm
          </span>
          <span
            className={`nav-link ${activeTab === 'player' ? 'active' : ''}`}
            onClick={() => setActiveTab('player')}
          >
            Đang phát
          </span>
          <span
            className={`nav-link ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            Cài đặt âm thanh
          </span>
        </div>
      </div>

      <div className="nav-right">
        <form onSubmit={handleSearch} className="nav-search">
          <IoSearchOutline className="nav-search-icon" />
          <input
            type="text"
            className="nav-search-input"
            placeholder="Tìm bài hát karaoke..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>
      </div>
    </nav>
  );
}
