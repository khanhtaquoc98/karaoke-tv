import { useKaraoke } from '../contexts/KaraokeContext';
import { IoCloseOutline, IoMusicalNotes, IoTrashOutline } from 'react-icons/io5';

export default function QueueSidebar({ isOpen, onClose }) {
  const { queue, currentIndex, setCurrentIndex, removeFromQueue, setIsPlaying } = useKaraoke();

  const decodeHTML = (html) => {
    const txt = document.createElement('textarea');
    txt.innerHTML = html;
    return txt.value;
  };

  const handlePlaySong = (index) => {
    setCurrentIndex(index);
    setIsPlaying(true);
  };

  return (
    <div className={`queue-sidebar ${isOpen ? 'open' : ''}`}>
      <div className="queue-header">
        <h3>
          <IoMusicalNotes />
          Danh sách chờ
          {queue.length > 0 && <span className="count">{queue.length}</span>}
        </h3>
        <button className="queue-close-btn" onClick={onClose}>
          <IoCloseOutline />
        </button>
      </div>

      <div className="queue-list">
        {queue.length === 0 ? (
          <div className="queue-empty">
            <div className="empty-icon">🎵</div>
            <p>Danh sách chờ trống</p>
            <p style={{ fontSize: '0.8rem', marginTop: '8px', opacity: 0.6 }}>
              Tìm kiếm và thêm bài hát vào đây
            </p>
          </div>
        ) : (
          queue.map((song, index) => (
            <div
              key={song.id}
              className={`queue-item ${index === currentIndex ? 'active' : ''}`}
              onClick={() => handlePlaySong(index)}
            >
              <span className="queue-item-number">
                {index === currentIndex ? '♪' : index + 1}
              </span>
              <div className="queue-item-thumb">
                <img src={song.thumbnail} alt={song.title} />
              </div>
              <div className="queue-item-info">
                <div className="queue-item-title">{decodeHTML(song.title)}</div>
                <div className="queue-item-channel">{song.channel}</div>
              </div>
              <button
                className="queue-item-remove"
                onClick={(e) => {
                  e.stopPropagation();
                  removeFromQueue(song.id);
                }}
                title="Xóa khỏi danh sách"
              >
                <IoTrashOutline />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
