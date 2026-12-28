// Soothing Web Audio API synthesizer for gentle quiz feedback chimes.
// Produces warm, low-volume ambient tones without external audio files.

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  peakGain: number,
  type: OscillatorType = 'sine',
) {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1400, now);

  // Smooth ADSR envelope for a soft, soothing chime
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.04);
  gain.gain.exponentialRampToValueAtTime(peakGain * 0.6, now + duration * 0.4);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.05);
}

/**
 * Plays a soothing ascending warm major-9th chime when an answer is correct.
 */
export function playCorrectTune(muted = false) {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  // C5 -> E5 -> G5 -> D6 soft pentatonic/add9 chord arpeggio
  const notes = [523.25, 659.25, 783.99, 1174.66];
  notes.forEach((freq, idx) => {
    playTone(ctx, freq, idx * 0.09, 0.75, 0.055, 'sine');
  });
}

/**
 * Plays a gentle, calm two-note marimba-like cadence when an answer is incorrect.
 */
export function playIncorrectTune(muted = false) {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  // Soft descending A4 -> E4 warm sine
  playTone(ctx, 440.0, 0, 0.45, 0.05, 'sine');
  playTone(ctx, 329.63, 0.14, 0.65, 0.045, 'triangle');
}

/**
 * Plays a peaceful completion chord when finishing the quiz.
 */
export function playCompletionTune(muted = false) {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const notes = [392.0, 493.88, 587.33, 783.99];
  notes.forEach((freq, idx) => {
    playTone(ctx, freq, idx * 0.11, 1.1, 0.05, 'sine');
  });
}
