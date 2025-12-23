import SongCard from "../components/SongCard.jsx";

export default function Home({ songs, onPlay }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {songs.map(song => (
        <SongCard key={song._id} song={song} onPlay={onPlay} />
      ))}
    </div>
  );
}
