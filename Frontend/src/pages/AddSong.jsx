import { useState } from "react";
import axios from "axios";

export default function AddSong() {
  const [songData, setSongData] = useState({
    title: "",
    artist: "",
    cover: null,
    audio: null,
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, files, value } = e.target;
    if (files) {
      setSongData({ ...songData, [name]: files[0] });
    } else {
      setSongData({ ...songData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!songData.title || !songData.artist || !songData.cover || !songData.audio) {
      alert("Please fill all fields and select files");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("title", songData.title);
    formData.append("artist", songData.artist);
    formData.append("cover", songData.cover);
    formData.append("audio", songData.audio);

    try {
      await axios.post("http://localhost:5000/api/songs/add", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Song uploaded successfully!");
      setSongData({ title: "", artist: "", cover: null, audio: null });
    } catch (err) {
      console.error(err);
      alert("Error uploading song");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white/10 backdrop-blur-md rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">Add New Song</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          name="title"
          placeholder="Song Title"
          value={songData.title}
          onChange={handleChange}
          className="p-2 rounded bg-zinc-800 text-white"
        />
        <input
          type="text"
          name="artist"
          placeholder="Artist"
          value={songData.artist}
          onChange={handleChange}
          className="p-2 rounded bg-zinc-800 text-white"
        />
        <input
          type="file"
          name="cover"
          accept="image/*"
          onChange={handleChange}
          className="p-2 text-white"
        />
        <input
          type="file"
          name="audio"
          accept="audio/*"
          onChange={handleChange}
          className="p-2 text-white"
        />
        <button
          type="submit"
          className="bg-green-500 text-black py-2 rounded font-bold hover:bg-green-600 transition"
          disabled={loading}
        >
          {loading ? "Uploading..." : "Upload Song"}
        </button>
      </form>
    </div>
  );
}
