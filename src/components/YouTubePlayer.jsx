import { useEffect, useRef, useCallback, useState } from 'react';
import YouTube from 'react-youtube';
import { useKaraoke } from '../contexts/KaraokeContext';

export default function YouTubePlayer() {
  const {
    currentSong,
    isPlaying,
    setIsPlaying,
    nextSong,
    audioSettings,
    playerRef,
  } = useKaraoke();

  const [playerReady, setPlayerReady] = useState(false);
  const delayTimeoutRef = useRef(null);
  const internalPlayerRef = useRef(null);

  const onReady = useCallback((event) => {
    internalPlayerRef.current = event.target;
    playerRef.current = event.target;
    setPlayerReady(true);
    try {
      event.target.setVolume(audioSettings.volume);
    } catch (e) { /* empty */ }
  }, [playerRef, audioSettings.volume]);

  const onEnd = useCallback(() => {
    nextSong();
  }, [nextSong]);

  const onStateChange = useCallback((event) => {
    // 1=playing, 2=paused
    if (event.data === 1) {
      setIsPlaying(true);
    } else if (event.data === 2) {
      setIsPlaying(false);
    }
  }, [setIsPlaying]);

  // Volume control
  useEffect(() => {
    if (internalPlayerRef.current && playerReady) {
      try {
        internalPlayerRef.current.setVolume(audioSettings.volume);
      } catch (e) { /* empty */ }
    }
  }, [audioSettings.volume, playerReady]);

  // Play/pause control with optional music delay for mic sync
  useEffect(() => {
    if (internalPlayerRef.current && playerReady) {
      try {
        if (isPlaying) {
          if (audioSettings.musicDelay > 0) {
            if (delayTimeoutRef.current) {
              clearTimeout(delayTimeoutRef.current);
            }
            delayTimeoutRef.current = setTimeout(() => {
              try {
                internalPlayerRef.current.playVideo();
              } catch (e) { /* empty */ }
            }, audioSettings.musicDelay);
          } else {
            internalPlayerRef.current.playVideo();
          }
        } else {
          internalPlayerRef.current.pauseVideo();
        }
      } catch (e) { /* empty */ }
    }
  }, [isPlaying, playerReady]);

  useEffect(() => {
    return () => {
      if (delayTimeoutRef.current) {
        clearTimeout(delayTimeoutRef.current);
      }
    };
  }, []);

  if (!currentSong) {
    return (
      <div className="player-placeholder">
        <div className="placeholder-icon">🎤</div>
        <p>Chọn bài hát để bắt đầu</p>
        <p className="placeholder-hint">Tìm kiếm bài hát yêu thích và bắt đầu karaoke</p>
      </div>
    );
  }

  const opts = {
    height: '100%',
    width: '100%',
    host: 'https://www.youtube-nocookie.com',
    playerVars: {
      autoplay: 1,
      controls: 1,
      modestbranding: 1,
      rel: 0,
      fs: 1,
      iv_load_policy: 3,
      cc_load_policy: 0,
      origin: window.location.origin,
      widget_referrer: window.location.origin,
      enablejsapi: 1,
    },
  };

  return (
    <div className="youtube-player-container">
      <YouTube
        key={currentSong.id}
        videoId={currentSong.id}
        opts={opts}
        onReady={onReady}
        onEnd={onEnd}
        onStateChange={onStateChange}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
}
