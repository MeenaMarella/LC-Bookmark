import React, { useState } from "react";
import { Editor, EditorState, convertFromRaw } from "draft-js";
import "draft-js/dist/Draft.css";

function BookmarkCard({ title, url, notes, favorite, onToggleFavorite }) {
  const [editorState, setEditorState] = useState(() => {
    try {
      if (notes && notes.blocks) {
        return EditorState.createWithContent(convertFromRaw(notes));
      }
      return EditorState.createEmpty();
    } catch (e) {
      return EditorState.createEmpty();
    }
  });

  return (
    <div className="bg-white shadow-md rounded-2xl p-4 flex flex-col justify-between hover:shadow-lg transition duration-200 border border-gray-100">
      {/* Header */}
      <div className="flex justify-between items-start">
        <h3 className="font-semibold text-lg text-gray-800 truncate pr-2">
          {title}
        </h3>
        <button
          onClick={onToggleFavorite}
          className={`text-xl transition ${
            favorite ? "text-yellow-400" : "text-gray-400"
          }`}
        >
          ★
        </button>
      </div>

      {/* Link */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 text-sm mt-1 hover:underline break-all"
      >
        {url}
      </a>

      {/* Notes Viewer */}
      <div className="mt-3 p-3 bg-gray-50 rounded-lg border border-gray-200 text-sm text-gray-700">
        <Editor
          editorState={editorState}
          readOnly={true}
          onChange={setEditorState}
        />
      </div>
    </div>
  );
}

export default BookmarkCard;
