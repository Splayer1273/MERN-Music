export default function Playlist({ songs, onPlay }) {
  return (
    <div>
      <h2 className="text-xl mb-4">My Playlist</h2>
      {songs.map(song => (
        <div
          key={song._id}
          onClick={() => onPlay(song)}
          className="flex items-center gap-4 p-2 hover:bg-zinc-800 cursor-pointer rounded"
        >
          <img src={song.coverUrl} className="h-12 w-12 rounded" />
          <div>
            <p>{song.title}</p>
            <p className="text-sm text-gray-400">{song.artist}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
