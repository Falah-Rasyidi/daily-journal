import { useEditor, EditorContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"

export default function Journal() {
  const bodyEditor = useEditor({
    extensions: [StarterKit],
  })

  return (
    <>
      <div className="flex h-screen flex-col items-center justify-center">
        <div className="journal-header">
          <div className="headers">
            <input type="text" id="title" placeholder="Entry title" />
            <input type="date" id="date" />
          </div>
        </div>
        <div className="journal-body">
          <EditorContent
            editor={bodyEditor}
            className="body-editor font-[PT_Serif]"
          />
        </div>
      </div>
    </>
  )
}
