export default function Sidebar({ setPage }) {
  return (
    <div className="hidden md:block w-52 bg-zinc-900 p-4">
      <p className="mb-3 text-gray-400 hover:text-white cursor-pointer" onClick={() => setPage("home")}>Home</p>
      <p className="mb-3 text-gray-400 hover:text-white cursor-pointer" onClick={() => setPage("playlist")}>Playlist</p>
      <button onClick={() => setPage("add")} className="hover:text-green-500">Add Song</button>

    </div>
  );
}
