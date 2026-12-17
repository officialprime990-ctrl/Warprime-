"use client";

import Image from "next/image";
import primePortrait from "../../public/official-prime-onyekachi-emmanuel.jpg";
import { useEffect, useState } from "react";

const VOICE_URL = "https://media.pixverse.ai/pixverse/audio/tts/440986581625613.mp3";

export default function WarprimeWelcome({ image, video, title }) {
  const [greeting, setGreeting] = useState("Welcome to WarPrime");
  const [day, setDay] = useState("");
  const [voiceReady, setVoiceReady] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const imageSrc = typeof image === "string" ? image : image.src;

  useEffect(() => {
    const now = new Date();
    const hour = now.getHours();
    setGreeting(hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening");
    setDay(new Intl.DateTimeFormat("en-NG", {
      weekday: "long",
      day: "numeric",
      month: "long",
    }).format(now));
  }, []);

  return (
    <section className="welcome-preview" aria-label="WarPrime daily welcome and media preview">
      <div className="welcome-topline">
        <span className="eyebrow">WARPRIME / DAILY SIGNAL</span>
        <span className="welcome-date">{day || "Stories · Ideas · Films"}</span>
      </div>

      <div className="welcome-heading">
        <div className="welcome-heading-copy">
          <h2>{greeting}, welcome to <em>WarPrime.</em></h2>
          <p>
            Stories become worlds. Ideas become something real. Explore original AI films,
            true war history, story worlds, creative technology and new opportunities to build.
          </p>
        </div>
        <div className="welcome-portrait">
          <Image
            src={primePortrait}
            alt="Official Prime, creator of WarPrime"
            sizes="58px"
            quality={60}
            loading="lazy"
            decoding="async"
            style={{ width: "58px", height: "58px", objectFit: "cover" }}
          />
          <span>OFFICIAL PRIME · COMMANDER WARPRIME</span>
        </div>
      </div>

      <div className="welcome-media">
        <article className="welcome-voice">
          <div className="welcome-voice-art">
            <Image
              src={image}
              alt="SWARM, a WarPrime original film"
              fill
              sizes="(max-width: 760px) 86px, 116px"
              quality={65}
              loading="eager"
              fetchPriority="low"
              decoding="async"
              style={{ objectFit: "cover" }}
            />
            <span className="welcome-art-stamp">WP</span>
          </div>
          <div className="welcome-voice-copy">
            <span className="eyebrow">VOICE INTRODUCTION · PIXVERSE</span>
            <h3>Hear what we create.</h3>
            <p>A short welcome from Commander Prime.</p>
            {voiceReady ? (
              <audio controls autoPlay preload="metadata">
                <source src={VOICE_URL} type="audio/mpeg" />
                Your browser does not support audio playback.
              </audio>
            ) : (
              <button
                className="welcome-media-play"
                type="button"
                onClick={() => setVoiceReady(true)}
                aria-label="Load and play the WarPrime voice introduction"
              >
                PLAY VOICE INTRODUCTION ↗
              </button>
            )}
          </div>
        </article>

        <article className="welcome-video">
          {videoReady ? (
            <video controls autoPlay playsInline preload="metadata" poster={imageSrc}>
              <source src={video} type="video/mp4" />
              Your browser does not support video playback.
            </video>
          ) : (
            <button
              className="welcome-video-launch"
              type="button"
              onClick={() => setVideoReady(true)}
              aria-label="Load and play the WarPrime video preview"
            >
              <Image
                src={image}
                alt=""
                fill
                sizes="(max-width: 760px) 90vw, 45vw"
                quality={65}
                loading="lazy"
                decoding="async"
                style={{ objectFit: "cover" }}
              />
              <span className="welcome-video-play">PLAY VIDEO PREVIEW ↗</span>
            </button>
          )}
          <div className="welcome-video-overlay" aria-hidden="true">
            <span>WARPRIME</span>
            <strong>IDEAS INTO WORLDS</strong>
          </div>
          <div className="welcome-video-label">
            <span className="eyebrow">WARPRIME ORIGINAL · VIDEO PREVIEW</span>
            <span>{title}</span>
            <a href="/films/swarm#trailer">Explore SWARM ↗</a>
          </div>
        </article>
      </div>
    </section>
  );
}
