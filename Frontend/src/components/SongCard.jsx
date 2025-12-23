import { useState, useEffect } from "react";

export default function SongCard({ song, onPlay }) {
  const [hovered, setHovered] = useState(false);
  const [displayScore, setDisplayScore] = useState(0);

  const score = 9; // You can add a `score` field in backend if needed

  useEffect(() => {
    if (!hovered) {
      setDisplayScore(0);
      return;
    }
    let c = 0;
    const timer = setInterval(() => {
      c += 0.1;
      if (c >= score) {
        c = score;
        clearInterval(timer);
      }
      setDisplayScore(c.toFixed(1));
    }, 20);
    return () => clearInterval(timer);
  }, [hovered]);

  return (
    <div
      className="bg-zinc-900 p-3 rounded-xl hover:scale-105 transition cursor-pointer relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onPlay(song)}
    >
      <img src={song.coverUrl} className="rounded-lg h-44 w-full object-cover" />
      <div className="absolute top-2 right-2 bg-green-500 text-black px-2 py-1 rounded-full text-xs font-bold transition-transform transform scale-0 hover:scale-100">
        ⭐ {displayScore}
      </div>
      <div className="play-btn absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 scale-0 bg-green-500 w-12 h-12 rounded-full flex items-center justify-center text-black text-2xl transition-transform group-hover:scale-100">
        ▶
      </div>
      <h4 className="mt-2">{song.title}</h4>
      <p className="text-sm text-gray-400">{song.artist}</p>
    </div>
  );
}
