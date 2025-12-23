import { useRef, useEffect, useState } from "react";

export default function Playbar({ song }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Auto play when song changes
  useEffect(() => {
    if (song && audioRef.current) {
      audioRef.current.load();
      audioRef.current.play();
      setPlaying(true);
    }
  }, [song]);

  if (!song) return null;

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (playing) audioRef.current.pause();
    else audioRef.current.play();

    setPlaying(!playing);
  };

  // Update progress
  const handleTimeUpdate = () => {
    setCurrentTime(audioRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    setDuration(audioRef.current.duration);
  };

  // Seek audio
  const handleSeek = (e) => {
    const time = Number(e.target.value);
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  };

  // Format time (mm:ss)
  const formatTime = (time) => {
    if (!time) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  return (
    <div className="fixed bottom-0 w-full bg-zinc-900 border-t border-zinc-800 px-4 py-2">
      <div className="flex items-center gap-4">
        {/* COVER */}
        <img
          src={song.coverUrl}
          alt={song.title}
          className="h-12 w-12 rounded object-cover"
        />

        {/* TITLE */}
        <div className="min-w-[120px]">
          <p className="text-white font-semibold truncate">{song.title}</p>
          <p className="text-sm text-gray-400 truncate">{song.artist}</p>
        </div>

        {/* PLAY BUTTON */}
        <button
          onClick={togglePlay}
          className="text-white text-2xl mx-4"
        >
          {playing ? "⏸" : "▶"}
        </button>

        {/* PROGRESS BAR */}
        <div className="flex items-center gap-2 w-full">
          <span className="text-xs text-gray-400 w-10">
            {formatTime(currentTime)}
          </span>

          <input
            type="range"
            min="0"
            max={duration || 0}
            value={currentTime}
            onChange={handleSeek}
            className="w-full accent-green-500"
          />

          <span className="text-xs text-gray-400 w-10">
            {formatTime(duration)}
          </span>
        </div>
      </div>

      {/* AUDIO */}
      <audio
        ref={audioRef}
        src={song.audioUrl}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
      />
    </div>
  );
}
