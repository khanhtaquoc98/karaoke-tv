import { useState } from 'react';
import { useKaraoke } from '../contexts/KaraokeContext';
import AudioSettings from './AudioSettings';
import MicControl from './MicControl';
import {
  IoPlaySharp,
  IoPauseSharp,
  IoPlaySkipForwardSharp,
  IoPlaySkipBackSharp,
  IoVolumeHighOutline,
  IoListOutline,
  IoSettingsOutline,
} from 'react-icons/io5';

export default function PlayerBar({ queueOpen, onToggleQueue, onGoToPlayer }) {
  const {
    currentSong,
    isPlaying,
    setIsPlaying,
    nextSong,
    prevSong,
    audioSettings,
    updateAudioSettings,
    queue,
    playerRef,
  } = useKaraoke();

  const [settingsOpen, setSettingsOpen] = useState(false);

  const decodeHTML = (html) => {
    const txt = document.createElement('textarea');
    txt.innerHTML = html;
    return txt.value;
  };

  const togglePlay = () => {
    if (playerRef.current) {
      if (isPlaying) {
        playerRef.current.pauseVideo();
      } else {
        playerRef.current.playVideo();
      }
    }
    setIsPlaying(!isPlaying);
  };

  if (!currentSong) return null;

  return (
    <>
      {/* Audio Settings Panel - slides up from above player bar */}
      <div className={`bottom-settings-panel ${settingsOpen ? 'open' : ''}`}>
        <div className="bottom-settings-content">
          <MicControl />
          <AudioSettings />
        </div>
      </div>

      {/* Backdrop for settings */}
      {settingsOpen && (
        <div
          className="bottom-settings-backdrop"
          onClick={() => setSettingsOpen(false)}
        />
      )}

      <div className="player-bar">
        <div className="player-song-info" onClick={onGoToPlayer} style={{ cursor: 'pointer' }}>
          <div className="player-thumb">
            <img src={currentSong.thumbnail} alt={currentSong.title} />
          </div>
          <div className="player-song-text">
            <div className="player-song-title">{decodeHTML(currentSong.title)}</div>
            <div className="player-song-channel">{currentSong.channel}</div>
          </div>
        </div>

        <div className="player-controls">
          <button className="player-btn" onClick={prevSong} title="Bài trước">
            <IoPlaySkipBackSharp />
          </button>
          <button className="player-btn play-pause" onClick={togglePlay}>
            {isPlaying ? <IoPauseSharp /> : <IoPlaySharp />}
          </button>
          <button className="player-btn" onClick={nextSong} title="Bài tiếp">
            <IoPlaySkipForwardSharp />
          </button>

          {isPlaying && (
            <div className="audio-visualizer">
              <div className="visualizer-bar"></div>
              <div className="visualizer-bar"></div>
              <div className="visualizer-bar"></div>
              <div className="visualizer-bar"></div>
              <div className="visualizer-bar"></div>
              <div className="visualizer-bar"></div>
            </div>
          )}
        </div>

        <div className="player-right">
          <div className="player-volume">
            <IoVolumeHighOutline className="player-volume-icon" />
            <input
              type="range"
              className="volume-slider"
              min={0}
              max={100}
              value={audioSettings.volume}
              onChange={(e) => updateAudioSettings('volume', parseInt(e.target.value))}
            />
          </div>
          <button
            className={`player-settings-btn ${settingsOpen ? 'active' : ''}`}
            onClick={() => setSettingsOpen(!settingsOpen)}
            title="Cài đặt âm thanh"
          >
            <IoSettingsOutline />
          </button>
          <button
            className={`player-queue-btn ${queueOpen ? 'active' : ''}`}
            onClick={onToggleQueue}
          >
            <IoListOutline />
            {queue.length > 0 && <span>{queue.length}</span>}
          </button>
        </div>
      </div>
    </>
  );
}
