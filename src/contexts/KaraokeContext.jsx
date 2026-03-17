import { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';

const KaraokeContext = createContext();

export function useKaraoke() {
  return useContext(KaraokeContext);
}

export function KaraokeProvider({ children }) {
  const [queue, setQueue] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [audioSettings, setAudioSettings] = useState({
    echo: 0.3,
    echoDelay: 0.15,
    bass: 5,
    treble: 3,
    reverb: 0.2,
    volume: 80,
    micVolume: 80,
    musicDelay: 0,       // delay nhạc (ms) để sync với mic
    pitch: 0,
  });

  const playerRef = useRef(null);
  const audioContextRef = useRef(null);
  const sourceNodeRef = useRef(null);
  const gainNodeRef = useRef(null);
  const bassFilterRef = useRef(null);
  const trebleFilterRef = useRef(null);

  const currentSong = currentIndex >= 0 && currentIndex < queue.length ? queue[currentIndex] : null;

  // Search YouTube API
  const searchYouTube = useCallback(async (query) => {
    if (!query.trim()) return;
    setSearchLoading(true);
    try {
      const apiKey = import.meta.env.VITE_YOUTUBE_API_KEY;
      const searchQuery = encodeURIComponent(query + ' karaoke');
      const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=20&q=${searchQuery}&type=video&key=${apiKey}`;
      const response = await fetch(url);
      const data = await response.json();
      if (data.items) {
        const results = data.items.map((item) => ({
          id: item.id.videoId,
          title: item.snippet.title,
          thumbnail: item.snippet.thumbnails.high?.url || item.snippet.thumbnails.medium?.url || item.snippet.thumbnails.default?.url,
          channel: item.snippet.channelTitle,
          publishedAt: item.snippet.publishedAt,
          description: item.snippet.description,
        }));
        setSearchResults(results);
      }
    } catch (error) {
      console.error('YouTube search error:', error);
      setSearchResults([]);
    } finally {
      setSearchLoading(false);
    }
  }, []);

  // Add song to queue
  const addToQueue = useCallback((song) => {
    setQueue((prev) => {
      const exists = prev.find((s) => s.id === song.id);
      if (exists) return prev;
      return [...prev, song];
    });
  }, []);

  // Play song immediately (jump to it)
  const playNow = useCallback((song) => {
    setQueue((prev) => {
      const exists = prev.find((s) => s.id === song.id);
      if (exists) {
        const idx = prev.findIndex((s) => s.id === song.id);
        setCurrentIndex(idx);
        return prev;
      }
      const newQueue = [...prev, song];
      setCurrentIndex(newQueue.length - 1);
      return newQueue;
    });
    setIsPlaying(true);
  }, []);

  // Next song
  const nextSong = useCallback(() => {
    if (currentIndex < queue.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
    }
  }, [currentIndex, queue.length]);

  // Previous song
  const prevSong = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setIsPlaying(true);
    }
  }, [currentIndex]);

  // Remove from queue
  const removeFromQueue = useCallback((songId) => {
    setQueue((prev) => {
      const idx = prev.findIndex((s) => s.id === songId);
      if (idx === -1) return prev;
      const newQueue = prev.filter((s) => s.id !== songId);
      if (idx < currentIndex) {
        setCurrentIndex((ci) => ci - 1);
      } else if (idx === currentIndex) {
        if (newQueue.length === 0) {
          setCurrentIndex(-1);
          setIsPlaying(false);
        } else if (idx >= newQueue.length) {
          setCurrentIndex(newQueue.length - 1);
        }
      }
      return newQueue;
    });
  }, [currentIndex]);

  // Reorder queue
  const moveInQueue = useCallback((fromIndex, toIndex) => {
    setQueue((prev) => {
      const newQueue = [...prev];
      const [moved] = newQueue.splice(fromIndex, 1);
      newQueue.splice(toIndex, 0, moved);
      // update currentIndex
      if (fromIndex === currentIndex) {
        setCurrentIndex(toIndex);
      } else if (fromIndex < currentIndex && toIndex >= currentIndex) {
        setCurrentIndex((ci) => ci - 1);
      } else if (fromIndex > currentIndex && toIndex <= currentIndex) {
        setCurrentIndex((ci) => ci + 1);
      }
      return newQueue;
    });
  }, [currentIndex]);

  // Update audio settings
  const updateAudioSettings = useCallback((key, value) => {
    setAudioSettings((prev) => ({ ...prev, [key]: value }));
  }, []);

  const value = {
    queue,
    currentIndex,
    currentSong,
    isPlaying,
    setIsPlaying,
    searchResults,
    searchLoading,
    audioSettings,
    playerRef,
    audioContextRef,
    sourceNodeRef,
    gainNodeRef,
    bassFilterRef,
    trebleFilterRef,
    searchYouTube,
    addToQueue,
    playNow,
    nextSong,
    prevSong,
    removeFromQueue,
    moveInQueue,
    updateAudioSettings,
    setCurrentIndex,
    setSearchResults,
  };

  return (
    <KaraokeContext.Provider value={value}>
      {children}
    </KaraokeContext.Provider>
  );
}
