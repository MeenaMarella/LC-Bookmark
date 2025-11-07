import React, { useState, useEffect } from "react";
import BookmarkCard from "../components/BookmarkCard";
import AddBookmarkForm from "../components/AddBookmarkFrom";
import Fuse from "fuse.js";

function Home() {
  const [bookmarks, setBookmarks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // ✅ Load saved bookmarks from localStorage on startup
  useEffect(() => {
    const saved = localStorage.getItem("bookmarks");
    if (saved) setBookmarks(JSON.parse(saved));
  }, []);

  // ✅ Save to localStorage whenever bookmarks change
  useEffect(() => {
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

  // ✅ Add a new bookmark
  const handleAddBookmark = (bookmark) => {
    setBookmarks([bookmark, ...bookmarks]);
  };

  // ✅ Delete a bookmark
  const handleDeleteBookmark = (index) => {
    const updated = bookmarks.filter((_, i) => i !== index);
    setBookmarks(updated);
  };

  // ✅ Toggle favorite
  const handleToggleFavorite = (index) => {
    const updated = bookmarks.map((bm, i) =>
      i === index ? { ...bm, favorite: !bm.favorite } : bm
    );
    setBookmarks(updated);
  };

  // ✅ Fuse.js search
  const fuse = new Fuse(bookmarks, {
    keys: ["title"],
    threshold: 0.3,
  });

  const results = searchTerm ? fuse.search(searchTerm).map((r) => r.item) : bookmarks;

  return (
    <main className="max-w-4xl mx-auto py-8 px-4 space-y-6">
      {/* Add Bookmark Form */}
      <AddBookmarkForm onAdd={handleAddBookmark} />

      {/* Search Bar */}
      <input
        type="text"
        placeholder="🔍 Search bookmarks..."
        className="w-full border rounded-xl px-4 py-2 shadow-sm focus:outline-none focus:ring focus:ring-blue-200"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Bookmarks Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {results.map((bm, index) => (
          <BookmarkCard
            key={index}
            {...bm}
            onToggleFavorite={() => handleToggleFavorite(index)}
            onDelete={() => handleDeleteBookmark(index)}
          />
        ))}
      </div>
    </main>
  );
}

export default Home;
