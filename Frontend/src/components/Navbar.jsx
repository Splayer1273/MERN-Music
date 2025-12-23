export default function Navbar({ setPage }) {
  return (
    <div className="h-14 bg-zinc-900 flex items-center px-4 font-bold sticky top-0 z-10">
      🎵 My Music App
      <div className="ml-auto flex gap-4">
        <button onClick={() => setPage("home")} className="hover:text-green-500">Home</button>
        <button onClick={() => setPage("playlist")} className="hover:text-green-500">Playlist</button>
        <button onClick={() => setPage("add")} className="hover:text-green-500">Add Song</button>

      </div>
    </div>
  );
}