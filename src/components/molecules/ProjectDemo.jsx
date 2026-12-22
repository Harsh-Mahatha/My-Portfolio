import { useRef, useState } from "react";
import { Sprig } from "../atoms/Botanical";

export default function ProjectDemo({ project }) {
  const video = useRef(null);
  const [showPlay, setShowPlay] = useState(true);

  async function playDemo() {
    const player = video.current;
    try {
      await player.play();
      player.focus({ preventScroll: true });
    } catch {
      // Keep the native controls available for retry or browser playback errors.
      setShowPlay(true);
    }
  }

  return (
    <div className="demo-player">
      <div className="demo-divider" aria-hidden="true">
        <span /><Sprig /><span />
      </div>
      <div className="demo-screen">
        {showPlay && (
          <button className="demo-play" type="button" onClick={playDemo}
            aria-label={`Play demo of ${project.title}`}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M5 3a1 1 0 0 1 1.5-.87l15 9a1 1 0 0 1 0 1.74l-15 9A1 1 0 0 1 5 21Z" />
            </svg>
            Play demo
          </button>
        )}
        <video id="demo" ref={video} src={project.videoUrl} poster={project.image}
          controls playsInline preload="none" aria-label={project.title + " demonstration"}
          onPlay={() => setShowPlay(false)} onEnded={() => setShowPlay(true)} />
      </div>
    </div>
  );
}
