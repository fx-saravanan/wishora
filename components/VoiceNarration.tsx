"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

/**
 * Wishoraa voice narration — speaks a wish aloud using the Web Speech API.
 * Always manual (button-driven) so narration never overrides recipient interaction.
 */
export default function VoiceNarration({ text, label = "Listen" }: { text: string; label?: string }) {
  const [speaking, setSpeaking] = useState(false);
  const [supported, setSupported] = useState(false);
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    setSupported(typeof window !== "undefined" && "speechSynthesis" in window);
    return () => { window.speechSynthesis?.cancel(); };
  }, []);

  useEffect(() => () => { window.speechSynthesis?.cancel(); }, []);

  const stop = () => { try { window.speechSynthesis?.cancel(); } catch { /* noop */ } setSpeaking(false); };

  const speak = () => {
    if (!supported) return;
    try {
      window.speechSynthesis?.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 0.92;
      utter.pitch = 1;
      utter.onend = () => setSpeaking(false);
      utter.onerror = () => setSpeaking(false);
      utterRef.current = utter;
      setSpeaking(true);
      window.speechSynthesis?.speak(utter);
    } catch { setSpeaking(false); }
  };

  const toggle = () => { if (speaking) stop(); else speak(); };

  if (!supported) {
    return <p className="font-body-sm text-body-sm text-on-surface-variant">Voice narration isn’t supported in this browser.</p>;
  }
  return (
    <button type="button" onClick={toggle} disabled={!text}
      className="inline-flex items-center gap-2 rounded-full bg-surface-container-high px-5 py-2.5 font-label-lg text-label-lg text-on-surface hover:bg-surface-bright transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      aria-pressed={speaking}>
      <Icon name={speaking ? "pause" : "play_arrow"} className="text-primary text-[18px]" />
      <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary-fixed">{speaking ? "Listening…" : "Voice"}</span>
      <span className="font-body-sm text-body-sm text-on-surface-variant">{speaking ? "Stop" : label}</span>
    </button>
  );
}
