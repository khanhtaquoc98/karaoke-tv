import { useKaraoke } from '../contexts/KaraokeContext';
import { IoPlaySharp, IoAddOutline } from 'react-icons/io5';

export default function SongCard({ song, onSongClick }) {
  const { addToQueue } = useKaraoke();

  const decodeHTML = (html) => {
    const txt = document.createElement('textarea');
    txt.innerHTML = html;
    return txt.value;
  };

  return (
    <div className="song-card">
      <div className="song-card-thumbnail" onClick={() => onSongClick(song)}>
        <img src={song.thumbnail} alt={song.title} loading="lazy" />
        <div className="song-card-overlay">
          <div className="song-card-play-btn">
            <IoPlaySharp />
          </div>
        </div>
        <div className="song-card-actions">
          <button
            className="song-card-action-btn"
            onClick={(e) => {
              e.stopPropagation();
              addToQueue(song);
            }}
            title="Thêm vào hàng đợi"
          >
            <IoAddOutline />
          </button>
        </div>
      </div>
      <div className="song-card-info">
        <div className="song-card-title">{decodeHTML(song.title)}</div>
        <div className="song-card-channel">{song.channel}</div>
      </div>
    </div>
  );
}
