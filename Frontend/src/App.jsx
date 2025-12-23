import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Playbar from "./components/Playbar.jsx";
import SongCard from "./components/SongCard.jsx";
import Home from "./pages/Home.jsx";
import Playlist from "./pages/Playlist.jsx";
import axios from "axios";
import AddSong from "./pages/AddSong.jsx";

export default function App() {
  const [currentSong, setCurrentSong] = useState(null);
  const [songs, setSongs] = useState([]);
  const [page, setPage] = useState("home");



  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/songs");
        setSongs(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchSongs();
  }, []);

  return (
    <>
      <Navbar setPage={setPage} />
      <div className="flex h-[calc(100vh-56px)]">
        <Sidebar setPage={setPage} />
        <div className="flex-1 p-4 overflow-y-auto">
          {page === "home" && <Home songs={songs} onPlay={setCurrentSong} />}
          {page === "playlist" && <Playlist songs={songs} onPlay={setCurrentSong} />}
        </div>
      </div>
      <Playbar song={currentSong} />

      // Inside the render
      <div className="flex-1 p-4 overflow-y-auto">
        {page === "home" && <Home songs={songs} onPlay={setCurrentSong} />}
        {page === "playlist" && <Playlist songs={songs} onPlay={setCurrentSong} />}
        {page === "add" && <AddSong />}
      </div>
    </>

  );
}
