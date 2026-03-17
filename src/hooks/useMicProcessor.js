import { useRef, useCallback, useEffect, useState } from 'react';
import { useKaraoke } from '../contexts/KaraokeContext';

export default function useMicProcessor() {
  const { audioSettings } = useKaraoke();
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState(null);

  const audioContextRef = useRef(null);
  const micStreamRef = useRef(null);
  const sourceRef = useRef(null);
  const gainRef = useRef(null);
  const delayRef = useRef(null);
  const feedbackRef = useRef(null);
  const bassRef = useRef(null);
  const trebleRef = useRef(null);
  const convolverRef = useRef(null);
  const reverbGainRef = useRef(null);
  const dryGainRef = useRef(null);

  const startMic = useCallback(async () => {
    try {
      setMicError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
      });

      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      audioContextRef.current = ctx;
      micStreamRef.current = stream;

      // Source from microphone
      const source = ctx.createMediaStreamSource(stream);
      sourceRef.current = source;

      // Gain node for mic volume
      const gain = ctx.createGain();
      gain.gain.value = audioSettings.micVolume / 100;
      gainRef.current = gain;

      // Bass filter (lowshelf)
      const bass = ctx.createBiquadFilter();
      bass.type = 'lowshelf';
      bass.frequency.value = 200;
      bass.gain.value = audioSettings.bass;
      bassRef.current = bass;

      // Treble filter (highshelf)
      const treble = ctx.createBiquadFilter();
      treble.type = 'highshelf';
      treble.frequency.value = 3000;
      treble.gain.value = audioSettings.treble;
      trebleRef.current = treble;

      // Echo (delay + feedback)
      const delay = ctx.createDelay(1.0);
      delay.delayTime.value = audioSettings.echoDelay;
      delayRef.current = delay;

      const feedback = ctx.createGain();
      feedback.gain.value = audioSettings.echo;
      feedbackRef.current = feedback;

      // Reverb using convolver
      const convolver = ctx.createConvolver();
      const reverbBuffer = createReverbImpulse(ctx, 2, 2.0, false);
      convolver.buffer = reverbBuffer;
      convolverRef.current = convolver;

      const reverbGain = ctx.createGain();
      reverbGain.gain.value = audioSettings.reverb;
      reverbGainRef.current = reverbGain;

      const dryGain = ctx.createGain();
      dryGain.gain.value = 1 - audioSettings.reverb * 0.5;
      dryGainRef.current = dryGain;

      // Connect: source -> gain -> bass -> treble -> (dry/reverb/echo) -> destination
      source.connect(gain);
      gain.connect(bass);
      bass.connect(treble);

      // Dry path
      treble.connect(dryGain);
      dryGain.connect(ctx.destination);

      // Echo path
      treble.connect(delay);
      delay.connect(feedback);
      feedback.connect(delay); // feedback loop
      feedback.connect(ctx.destination);

      // Reverb path
      treble.connect(convolver);
      convolver.connect(reverbGain);
      reverbGain.connect(ctx.destination);

      setMicActive(true);
    } catch (error) {
      console.error('Mic error:', error);
      setMicError('Không thể truy cập microphone. Hãy kiểm tra quyền truy cập.');
      setMicActive(false);
    }
  }, [audioSettings]);

  const stopMic = useCallback(() => {
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((track) => track.stop());
      micStreamRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    setMicActive(false);
  }, []);

  // Create reverb impulse response
  function createReverbImpulse(ctx, channels, duration, decay) {
    const sampleRate = ctx.sampleRate;
    const length = sampleRate * duration;
    const impulse = ctx.createBuffer(channels, length, sampleRate);

    for (let c = 0; c < channels; c++) {
      const channelData = impulse.getChannelData(c);
      for (let i = 0; i < length; i++) {
        channelData[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay ? 2 : 1.5);
      }
    }
    return impulse;
  }

  // Update audio parameters in real-time
  useEffect(() => {
    if (!micActive) return;

    if (gainRef.current) {
      gainRef.current.gain.value = audioSettings.micVolume / 100;
    }
    if (bassRef.current) {
      bassRef.current.gain.value = audioSettings.bass;
    }
    if (trebleRef.current) {
      trebleRef.current.gain.value = audioSettings.treble;
    }
    if (delayRef.current) {
      delayRef.current.delayTime.value = audioSettings.echoDelay;
    }
    if (feedbackRef.current) {
      feedbackRef.current.gain.value = audioSettings.echo;
    }
    if (reverbGainRef.current) {
      reverbGainRef.current.gain.value = audioSettings.reverb;
    }
    if (dryGainRef.current) {
      dryGainRef.current.gain.value = 1 - audioSettings.reverb * 0.5;
    }
  }, [audioSettings, micActive]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopMic();
    };
  }, [stopMic]);

  return {
    micActive,
    micError,
    startMic,
    stopMic,
  };
}
