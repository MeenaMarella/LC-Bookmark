import React, { useState } from "react";
import {
  Editor,
  EditorState,
  RichUtils,
  convertToRaw,
  convertFromRaw,
} from "draft-js";
import "draft-js/dist/Draft.css";

function RichTextEditor({ value, onChange }) {
  const [editorState, setEditorState] = useState(
    value
      ? EditorState.createWithContent(convertFromRaw(value))
      : EditorState.createEmpty()
  );

  const handleChange = (state) => {
    setEditorState(state);
    onChange(convertToRaw(state.getCurrentContent()));
  };

  const handleKeyCommand = (command) => {
    const newState = RichUtils.handleKeyCommand(editorState, command);
    if (newState) {
      handleChange(newState);
      return "handled";
    }
    return "not-handled";
  };

  const toggleInlineStyle = (style) => {
    handleChange(RichUtils.toggleInlineStyle(editorState, style));
  };

  return (
    <div className="border rounded-lg p-2 bg-white shadow-sm">
      <div className="flex gap-2 mb-2">
        <button
          onClick={() => toggleInlineStyle("BOLD")}
          className="px-2 py-1 bg-gray-100 rounded hover:bg-gray-200"
        >
          B
        </button>
        <button
          onClick={() => toggleInlineStyle("ITALIC")}
          className="px-2 py-1 bg-gray-100 rounded hover:bg-gray-200 italic"
        >
          I
        </button>
        <button
          onClick={() => toggleInlineStyle("CODE")}
          className="px-2 py-1 bg-gray-100 rounded hover:bg-gray-200 font-mono"
        >
          {"</>"}
        </button>
      </div>

      <div className="border rounded p-2 min-h-[100px] cursor-text">
        <Editor
          editorState={editorState}
          onChange={handleChange}
          handleKeyCommand={handleKeyCommand}
        />
      </div>
    </div>
  );
}

export default RichTextEditor;
