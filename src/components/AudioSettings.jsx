import { useState } from 'react';
import { useKaraoke } from '../contexts/KaraokeContext';
import {
  IoSettingsOutline,
  IoChevronDownOutline,
  IoVolumeHighOutline,
  IoMicOutline,
  IoTimerOutline,
  IoMusicalNotesOutline,
} from 'react-icons/io5';

export default function AudioSettings() {
  const { audioSettings, updateAudioSettings } = useKaraoke();
  const [expanded, setExpanded] = useState(true);

  const settings = [
    {
      key: 'volume',
      label: 'Âm lượng nhạc',
      icon: <IoVolumeHighOutline />,
      min: 0,
      max: 100,
      step: 1,
      unit: '%',
      color: '#00d4ff',
    },
    {
      key: 'micVolume',
      label: 'Âm lượng Mic',
      icon: <IoMicOutline />,
      min: 0,
      max: 100,
      step: 1,
      unit: '%',
      color: '#ff2d7b',
    },
    {
      key: 'echo',
      label: 'Echo (Tiếng vang)',
      icon: <IoMusicalNotesOutline />,
      min: 0,
      max: 1,
      step: 0.05,
      unit: '',
      color: '#7b2ff7',
      description: 'Điều chỉnh mức độ echo/tiếng vang',
    },
    {
      key: 'echoDelay',
      label: 'Echo Delay',
      icon: <IoTimerOutline />,
      min: 0.01,
      max: 0.5,
      step: 0.01,
      unit: 's',
      color: '#a855f7',
      description: 'Thời gian trễ giữa các tiếng vang',
    },
    {
      key: 'reverb',
      label: 'Reverb (Âm vọng)',
      icon: <IoMusicalNotesOutline />,
      min: 0,
      max: 1,
      step: 0.05,
      unit: '',
      color: '#00ff88',
      description: 'Hiệu ứng không gian phòng hát',
    },
    {
      key: 'bass',
      label: 'Bass',
      icon: <IoVolumeHighOutline />,
      min: -10,
      max: 15,
      step: 1,
      unit: 'dB',
      color: '#ff6b6b',
      description: 'Tăng/giảm âm trầm',
    },
    {
      key: 'treble',
      label: 'Treble',
      icon: <IoVolumeHighOutline />,
      min: -10,
      max: 15,
      step: 1,
      unit: 'dB',
      color: '#fbbf24',
      description: 'Tăng/giảm âm cao',
    },
    {
      key: 'musicDelay',
      label: 'Music Delay (Sync Mic)',
      icon: <IoTimerOutline />,
      min: 0,
      max: 1000,
      step: 10,
      unit: 'ms',
      color: '#06b6d4',
      description: 'Trễ nhạc để đồng bộ với mic, giảm hiện tượng nhạc trước mic sau',
    },
    {
      key: 'pitch',
      label: 'Pitch (Tone giọng)',
      icon: <IoMusicalNotesOutline />,
      min: -12,
      max: 12,
      step: 1,
      unit: '',
      color: '#ec4899',
      description: 'Tăng/giảm tone bài hát',
    },
  ];

  return (
    <div className="audio-settings-panel">
      <div className="audio-settings-header" onClick={() => setExpanded(!expanded)}>
        <h3>
          <IoSettingsOutline className="settings-icon" />
          Cài đặt âm thanh Karaoke
        </h3>
        <button className={`audio-settings-toggle ${expanded ? 'expanded' : ''}`}>
          <IoChevronDownOutline />
        </button>
      </div>

      {expanded && (
        <div className="audio-settings-grid">
          {settings.map((setting) => (
            <div key={setting.key} className="audio-setting-item">
              <div className="audio-setting-label">
                <span>
                  {setting.icon} {setting.label}
                </span>
                <span className="setting-value" style={{ color: setting.color }}>
                  {audioSettings[setting.key]}{setting.unit}
                </span>
              </div>
              {setting.description && (
                <p style={{
                  fontSize: '0.72rem',
                  color: 'var(--text-muted)',
                  marginBottom: '10px',
                  lineHeight: 1.3,
                }}>
                  {setting.description}
                </p>
              )}
              <input
                type="range"
                min={setting.min}
                max={setting.max}
                step={setting.step}
                value={audioSettings[setting.key]}
                onChange={(e) => updateAudioSettings(setting.key, parseFloat(e.target.value))}
                style={{
                  background: `linear-gradient(to right, ${setting.color} 0%, ${setting.color} ${
                    ((audioSettings[setting.key] - setting.min) / (setting.max - setting.min)) * 100
                  }%, rgba(255,255,255,0.1) ${
                    ((audioSettings[setting.key] - setting.min) / (setting.max - setting.min)) * 100
                  }%, rgba(255,255,255,0.1) 100%)`,
                }}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
