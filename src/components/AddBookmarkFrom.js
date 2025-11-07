import React, { useState } from "react";
import { request, gql } from "graphql-request";

const AddBookmarkForm = ({ onAdd }) => {
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return;
    onAdd({ title, url, difficulty, notes });
    setUrl("");
    setTitle("");
    setDifficulty("");
    setNotes("");
  };

  const fetchProblemData = async () => {
    try {
      // Extract slug from LeetCode URL
      const slug = url.split("/problems/")[1]?.split("/")[0];
      if (!slug) {
        alert("Invalid LeetCode problem URL!");
        return;
      }

      // ✅ Use CORS proxy
      const endpoint =
        "https://cors-anywhere.herokuapp.com/https://leetcode.com/graphql";

      const query = gql`
        query getQuestionDetail($titleSlug: String!) {
          question(titleSlug: $titleSlug) {
            title
            difficulty
          }
        }
      `;

      // ✅ This is the part you asked about
      const data = await request(
        endpoint,
        query,
        { titleSlug: slug },
        { origin: "https://leetcode.com" }
      );

      setTitle(data.question.title);
      setDifficulty(data.question.difficulty);
    } catch (error) {
      console.error(error);
      alert("Failed to fetch problem details.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 border rounded-lg shadow-md bg-white space-y-3"
    >
      <div className="flex gap-2">
        <input
          type="url"
          placeholder="LeetCode problem URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="flex-1 border px-3 py-2 rounded-md"
        />
        <button
          type="button"
          onClick={fetchProblemData}
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
        >
          Fetch
        </button>
      </div>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border px-3 py-2 rounded-md"
      />

      <input
        type="text"
        placeholder="Difficulty"
        value={difficulty}
        onChange={(e) => setDifficulty(e.target.value)}
        className="w-full border px-3 py-2 rounded-md"
      />

      <textarea
        placeholder="Notes (optional)"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        className="w-full border px-3 py-2 rounded-md"
      />

      <button
        type="submit"
        className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600"
      >
        Add Bookmark
      </button>
    </form>
  );
};

export default AddBookmarkForm;
