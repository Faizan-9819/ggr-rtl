"use client";

import { useEffect, useRef } from "react";

/**
 * The YouTube player in the /features video lightbox.
 *
 * It is only mounted after that click, with `autoplay=1`, so the video starts
 * with sound where the browser allows it (Chrome, Edge). Safari, iOS, Firefox
 * and Brave refuse unmuted autoplay inside a cross-origin iframe even after a
 * click on the page, which left the player sitting on its own play button. For
 * those, the IFrame Player API (`enablejsapi=1`) restarts it muted — muted
 * playback is allowed everywhere — and YouTube's own unmute control is right
 * there. The API script is fetched on the first play, never before.
 */

/* Just the corner of the IFrame Player API used here. */
type Player = {
  mute(): void;
  playVideo(): void;
  getPlayerState(): number;
};
type PlayerEvent = { target: Player };
type YouTubeApi = {
  Player: new (
    iframe: HTMLIFrameElement,
    options: { events: Record<string, (event: PlayerEvent) => void> },
  ) => Player;
};

declare global {
  interface Window {
    YT?: YouTubeApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

/* Player states that mean playback never began. */
const UNSTARTED = -1;
const CUED = 5;
/* `onAutoplayBlocked` is the main signal, but it can fire before the API has
   attached to the iframe. Still not started this long after the player is
   ready counts as blocked too. */
const START_GRACE_MS = 2500;

let api: Promise<YouTubeApi> | null = null;

function loadYouTubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  api ??= new Promise<YouTubeApi>((resolve, reject) => {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      resolve(window.YT!);
    };
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    script.onerror = () => {
      api = null;
      reject(new Error("YouTube IFrame API failed to load"));
    };
    document.head.appendChild(script);
  });
  return api;
}

export default function YouTubeEmbed({
  youtubeId,
  title,
}: {
  youtubeId: string;
  title: string;
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    let live = true;
    let timer: number | undefined;

    const startMuted = (player: Player) => {
      if (!live) return;
      player.mute();
      player.playVideo();
    };

    loadYouTubeApi()
      .then((YT) => {
        if (!live) return;
        // Attaches to the iframe below rather than replacing it. Never
        // destroy() it: that removes the iframe React owns.
        new YT.Player(iframe, {
          events: {
            onAutoplayBlocked: ({ target }) => startMuted(target),
            onReady: ({ target }) => {
              timer = window.setTimeout(() => {
                const state = target.getPlayerState();
                if (state === UNSTARTED || state === CUED) startMuted(target);
              }, START_GRACE_MS);
            },
          },
        });
      })
      // Without the API the plain autoplay attempt still stands.
      .catch(() => {});

    return () => {
      live = false;
      window.clearTimeout(timer);
    };
  }, [youtubeId]);

  return (
    <iframe
      key={youtubeId}
      ref={iframeRef}
      // Default controls are kept so viewers can scrub and pause.
      // youtube-nocookie still trims the share / watch-later overlay, rel=0
      // keeps end cards to this channel and iv_load_policy=3 drops
      // annotations.
      src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&enablejsapi=1&rel=0&modestbranding=1&iv_load_policy=3&playsinline=1`}
      title={title}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
      className="absolute inset-0 h-full w-full border-0"
    />
  );
}
