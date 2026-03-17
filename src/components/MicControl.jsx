import useMicProcessor from '../hooks/useMicProcessor';
import { IoMicOutline, IoMicOffOutline } from 'react-icons/io5';

export default function MicControl() {
  const { micActive, micError, startMic, stopMic } = useMicProcessor();

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: `1px solid ${micActive ? 'var(--neon-green)' : 'var(--border-color)'}`,
      borderRadius: 'var(--radius-md)',
      padding: '20px',
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      marginBottom: '20px',
      transition: 'border-color 0.3s ease',
    }}>
      <button
        onClick={micActive ? stopMic : startMic}
        style={{
          width: '52px',
          height: '52px',
          borderRadius: '50%',
          border: 'none',
          background: micActive
            ? 'linear-gradient(135deg, #00ff88 0%, #00cc6a 100%)'
            : 'linear-gradient(135deg, #e50914 0%, #ff6b6b 100%)',
          color: 'white',
          fontSize: '1.4rem',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: micActive
            ? '0 0 20px rgba(0, 255, 136, 0.4)'
            : '0 0 20px rgba(229, 9, 20, 0.4)',
          transition: 'all 0.3s ease',
          flexShrink: 0,
          animation: micActive ? 'pulse 2s ease-in-out infinite' : 'none',
        }}
      >
        {micActive ? <IoMicOutline /> : <IoMicOffOutline />}
      </button>

      <div>
        <h4 style={{
          fontSize: '0.95rem',
          fontWeight: 600,
          marginBottom: '4px',
          color: micActive ? 'var(--neon-green)' : 'var(--text-primary)',
        }}>
          {micActive ? '🎤 Mic đang bật' : '🎤 Microphone'}
        </h4>
        <p style={{
          fontSize: '0.78rem',
          color: 'var(--text-muted)',
          lineHeight: 1.4,
        }}>
          {micActive
            ? 'Echo, bass, reverb đang được áp dụng. Hát ngay!'
            : 'Bấm để bật mic với hiệu ứng karaoke (echo, reverb, bass)'}
        </p>
        {micError && (
          <p style={{
            fontSize: '0.78rem',
            color: '#ff6b6b',
            marginTop: '6px',
          }}>
            ⚠️ {micError}
          </p>
        )}
      </div>
    </div>
  );
}
