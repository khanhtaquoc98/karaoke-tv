import { IoPlaySharp, IoAddOutline, IoCloseOutline } from 'react-icons/io5';

export default function SongActionPopup({ song, onPlayNow, onAddToQueue, onClose }) {
  if (!song) return null;

  const decodeHTML = (html) => {
    const txt = document.createElement('textarea');
    txt.innerHTML = html;
    return txt.value;
  };

  return (
    <div className="song-action-popup-overlay" onClick={onClose}>
      <div className="song-action-popup" onClick={(e) => e.stopPropagation()}>
        <button className="popup-close-btn" onClick={onClose}>
          <IoCloseOutline />
        </button>

        <div className="popup-song-info">
          <div className="popup-song-thumbnail">
            <img src={song.thumbnail} alt={song.title} />
          </div>
          <div className="popup-song-text">
            <div className="popup-song-title">{decodeHTML(song.title)}</div>
            <div className="popup-song-channel">{song.channel}</div>
          </div>
        </div>

        <div className="popup-actions">
          <button className="popup-action-btn play-now" onClick={() => onPlayNow(song)}>
            <IoPlaySharp />
            <span>Phát ngay</span>
            <span className="popup-action-hint">Thay thế bài đang phát</span>
          </button>
          <button className="popup-action-btn add-queue" onClick={() => onAddToQueue(song)}>
            <IoAddOutline />
            <span>Thêm vào danh sách chờ</span>
            <span className="popup-action-hint">Phát sau bài hiện tại</span>
          </button>
        </div>
      </div>
    </div>
  );
}
