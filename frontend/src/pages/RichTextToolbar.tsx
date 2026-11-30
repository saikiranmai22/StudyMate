
import type { Editor } from "@tiptap/react";
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  Heading1,
  Heading2,
  List,
  ListOrdered,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Highlighter,
  Undo2,
  Redo2,
  Palette,
  Minus,
} from "lucide-react";
import { useState } from "react";
interface RichTextToolbarProps {
  editor: Editor;
}

const colors = [
  "#000000",
  "#64748b",
  "#dc2626",
  "#ea580c",
  "#ca8a04",
  "#16a34a",
  "#0891b2",
  "#2563eb",
  "#7c3aed",
  "#db2777",
];

export default function RichTextToolbar({
  editor,
}: RichTextToolbarProps) {

    const [fontSize, setFontSize] = useState("16px");

    const changeFontSize = (size: string) => {
      setFontSize(size);

      editor
        .chain()
        .focus()
        .setMark("textStyle", { fontSize: size })
        .run();
    };

  const buttonClass = (active = false) =>
    `rich-toolbar-button ${active ? "active" : ""}`;

  return (
    <div className="rich-text-toolbar">
    <select
      className="rich-toolbar-select"
      value={fontSize}
      onChange={(event) => changeFontSize(event.target.value)}
      aria-label="Font size"
    >
      <option value="12px">12</option>
      <option value="14px">14</option>
      <option value="16px">16</option>
      <option value="18px">18</option>
      <option value="20px">20</option>
      <option value="24px">24</option>
      <option value="28px">28</option>
      <option value="32px">32</option>
    </select>

    <span className="rich-toolbar-divider" />

      <button
        type="button"
        className={buttonClass()}
        title="Undo"
        onClick={() => editor.chain().focus().undo().run()}
        disabled={!editor.can().undo()}
      >
        <Undo2 size={17} />
      </button>

      <button
        type="button"
        className={buttonClass()}
        title="Redo"
        onClick={() => editor.chain().focus().redo().run()}
        disabled={!editor.can().redo()}
      >
        <Redo2 size={17} />
      </button>

      <span className="rich-toolbar-divider" />

      <button
        type="button"
        className={buttonClass(editor.isActive("bold"))}
        title="Bold"
        onClick={() => editor.chain().focus().toggleBold().run()}
      >
        <Bold size={17} />
      </button>

      <button
        type="button"
        className={buttonClass(editor.isActive("italic"))}
        title="Italic"
        onClick={() => editor.chain().focus().toggleItalic().run()}
      >
        <Italic size={17} />
      </button>

      <button
        type="button"
        className={buttonClass(editor.isActive("underline"))}
        title="Underline"
        onClick={() => editor.chain().focus().toggleUnderline().run()}
      >
        <UnderlineIcon size={17} />
      </button>

      <button
        type="button"
        className={buttonClass(editor.isActive("strike"))}
        title="Strikethrough"
        onClick={() => editor.chain().focus().toggleStrike().run()}
      >
        <Strikethrough size={17} />
      </button>

      <span className="rich-toolbar-divider" />

      <button
        type="button"
        className={buttonClass(editor.isActive("heading", { level: 1 }))}
        title="Heading 1"
        onClick={() =>
          editor.chain().focus().toggleHeading({ level: 1 }).run()
        }
      >
        <Heading1 size={18} />
      </button>

      <button
        type="button"
        className={buttonClass(editor.isActive("heading", { level: 2 }))}
        title="Heading 2"
        onClick={() =>
          editor.chain().focus().toggleHeading({ level: 2 }).run()
        }
      >
        <Heading2 size={18} />
      </button>

      <span className="rich-toolbar-divider" />

      <button
        type="button"
        className={buttonClass(editor.isActive("bulletList"))}
        title="Bullet list"
        onClick={() => editor.chain().focus().toggleBulletList().run()}
      >
        <List size={18} />
      </button>

      <button
        type="button"
        className={buttonClass(editor.isActive("orderedList"))}
        title="Numbered list"
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
      >
        <ListOrdered size={18} />
      </button>

      <span className="rich-toolbar-divider" />

      <button
        type="button"
        className={buttonClass(editor.isActive({ textAlign: "left" }))}
        title="Align left"
        onClick={() =>
          editor.chain().focus().setTextAlign("left").run()
        }
      >
        <AlignLeft size={17} />
      </button>

      <button
        type="button"
        className={buttonClass(editor.isActive({ textAlign: "center" }))}
        title="Align center"
        onClick={() =>
          editor.chain().focus().setTextAlign("center").run()
        }
      >
        <AlignCenter size={17} />
      </button>

      <button
        type="button"
        className={buttonClass(editor.isActive({ textAlign: "right" }))}
        title="Align right"
        onClick={() =>
          editor.chain().focus().setTextAlign("right").run()
        }
      >
        <AlignRight size={17} />
      </button>

      <span className="rich-toolbar-divider" />

      <label className="rich-toolbar-color" title="Text colour">
        <Palette size={17} />
        <input
          type="color"
          aria-label="Text colour"
          onChange={(event) =>
            editor.chain().focus().setColor(event.target.value).run()
          }
        />
      </label>

      <label className="rich-toolbar-color" title="Highlight colour">
        <Highlighter size={17} />
        <input
          type="color"
          aria-label="Highlight colour"
          defaultValue="#fef08a"
          onChange={(event) =>
            editor.chain().focus().toggleHighlight({
              color: event.target.value,
            }).run()
          }
        />
      </label>

      <button
        type="button"
        className={buttonClass()}
        title="Remove formatting"
        onClick={() =>
          editor.chain().focus().unsetAllMarks().clearNodes().run()
        }
      >
        <Minus size={17} />
      </button>
    </div>
  );
}
