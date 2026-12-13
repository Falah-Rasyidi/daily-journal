import type { JournalPage, JournalContentProps } from "@/pages/Journal"
import { EditorContent, useEditor } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import { TrashIcon } from "lucide-react"

export default function JournalPage({
  journalID,
  setJournalPages,
  journalPageID,
  title,
  date,
  body,
}: JournalContentProps) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: body,

    // Fires whenever the editor's content changes
    onUpdate: ({ editor }) => {
      const updatedBody = editor.getHTML()

      setJournalPages((prev) =>
        prev.map((page) =>
          page.journalPageID === journalPageID
            ? { ...page, body: updatedBody }
            : page
        )
      )
    },
  })

  function deleteJournalPage() {
    fetch(`http://localhost:5219/journal/${journalID}/pages/${journalPageID}`, {
      method: "DELETE",
    }).then((response) => {
      switch (response.status) {
        case 200:
          setJournalPages((prev) =>
            prev.filter((page) => page.journalPageID !== journalPageID)
          )
          break
        case 422: // Can't delete last entry
          alert("Cannot delete last entry")
          break
      }
    })
  }

  return (
    <>
      <div className="mt-10 mb-10 h-auto w-auto rounded-sm bg-[url('https://images.unsplash.com/photo-1653299832314-5d3dc1e5a83c?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D')] bg-repeat-y p-3 drop-shadow-xl/80">
        <div className="flex flex-col">
          <div className="journal-header">
            <div className="headers">
              <div className="flex justify-end pr-1">
                <button onClick={() => deleteJournalPage()}>
                  <TrashIcon width="4mm" height="5mm" />
                </button>
              </div>
              <div className="flex justify-between">
                <input
                  value={title}
                  onChange={(e) =>
                    setJournalPages((prev) =>
                      prev.map((page) =>
                        page.journalPageID === journalPageID
                          ? { ...page, title: e.target.value }
                          : page
                      )
                    )
                  }
                  className="text-[18px] outline-none"
                  placeholder="Entry title"
                />
                <input
                  type="date"
                  value={date.split("T")[0]}
                  onChange={(e) =>
                    setJournalPages((prev) =>
                      prev.map((page) =>
                        page.journalPageID === journalPageID
                          ? { ...page, date: e.target.value }
                          : page
                      )
                    )
                  }
                  className="outline-none"
                />
              </div>
            </div>
          </div>
          <div className="journal-body flex gap-3">
            <EditorContent
              editor={editor}
              className="body-editor pr-0 pl-0 font-[PT_Serif]"
            />
          </div>
        </div>
      </div>
    </>
  )
}
