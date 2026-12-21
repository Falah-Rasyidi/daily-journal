import type { JournalPage, JournalContentProps } from "@/pages/Journal"
import { EditorContent, useEditor } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import { TrashIcon } from "lucide-react"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "../ui/hover-card"
import { useEffect, useRef, useState } from "react"

type MoodOption = { level: number; colour: string }
type SaveStatus = "saved" | "saving" | "unsaved" | "error"

const moodOptions: MoodOption[] = [
  { level: 0, colour: "white" },
  { level: 1, colour: "#f65f13" },
  { level: 2, colour: "#ffe500" },
  { level: 3, colour: "#a6e920" },
  { level: 4, colour: "#33adff" },
  { level: 5, colour: "#ff0aad" },
]

export default function JournalPage({
  journalID,
  year,
  setJournalPages,
  setDates,
  journalPageID,
  title,
  date,
  body,
  mood,
  checklist,
}: JournalContentProps) {
  const [status, setStatus] = useState<SaveStatus>("saved")
  const isFirstRender = useRef(true)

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

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    setStatus("unsaved")
    const timer = setTimeout(() => {
      fetch(
        `http://localhost:5219/journal/${journalID}/pages/${journalPageID}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            journalPageID: journalPageID,
            title: title,
            date: date,
            body: body,
            mood: mood,
            checklist: checklist,
          }),
        }
      ).then((response) => {
        if (response.ok) {
          setStatus("saved")
        }
      })
    }, 1500)

    return () => clearTimeout(timer)
  }, [title, date, body, mood, checklist])

  function handleMoodChange(
    e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>
  ) {
    setJournalPages((prev) =>
      prev.map((page) =>
        page.journalPageID === journalPageID
          ? { ...page, mood: parseInt(e.target.value) }
          : page
      )
    )

    setDates((prev) =>
      prev.map((day) =>
        day.date === date ? { ...day, mood: parseInt(e.target.value) } : day
      )
    )
  }

  function handleDateChange(
    e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>
  ) {
    const changedDate = Date.parse(e.target.value)
    const targetYear = Date.parse(year)

    // ensure year is in bounds
    if (changedDate >= Date.parse(year + 1)) {
    } else if (changedDate < targetYear) {
    } else {
      setJournalPages((prev) =>
        prev.map((page) =>
          page.journalPageID === journalPageID
            ? { ...page, date: e.target.value }
            : page
        )
      )
    }
  }

  function deleteJournalPage() {
    if (confirm("Would you like to delete this entry?")) {
      fetch(
        `http://localhost:5219/journal/${journalID}/pages/${journalPageID}`,
        {
          method: "DELETE",
        }
      ).then((response) => {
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
  }

  return (
    <>
      <div className="mt-10 mb-10 h-auto w-auto rounded-sm p-3 drop-shadow-xl/25">
        <div className="mb-1 w-fit rounded-sm bg-gray-100 px-1">{status}</div>
        <div className="flex flex-col">
          <div className="journal-header">
            <div className="headers">
              <div className="flex items-center justify-between pt-2 pr-1">
                <HoverCard>
                  <HoverCardTrigger
                    delay={10}
                    closeDelay={100}
                    render={
                      <div
                        className="h-5 w-5 rounded-full border border-[#A3A3A3]"
                        style={{ backgroundColor: moodOptions[mood].colour }}
                      ></div>
                    }
                  />
                  <HoverCardContent
                    side={"right"}
                    className="flex w-fit flex-col gap-0.5 p-1"
                  >
                    <div className="mood-buttons grid grid-flow-col gap-1 p-1">
                      <input
                        type="radio"
                        id="mood1"
                        value="1"
                        name="mood"
                        onChange={(e) => handleMoodChange(e)}
                        checked={mood === 1}
                      />
                      <input
                        type="radio"
                        id="mood2"
                        value="2"
                        name="mood"
                        onChange={(e) => handleMoodChange(e)}
                        checked={mood === 2}
                      />
                      <input
                        type="radio"
                        id="mood3"
                        value="3"
                        name="mood"
                        onChange={(e) => handleMoodChange(e)}
                        checked={mood === 3}
                      />
                      <input
                        type="radio"
                        id="mood4"
                        value="4"
                        name="mood"
                        onChange={(e) => handleMoodChange(e)}
                        checked={mood === 4}
                      />
                      <input
                        type="radio"
                        id="mood5"
                        value="5"
                        name="mood"
                        onChange={(e) => handleMoodChange(e)}
                        checked={mood === 5}
                      />
                    </div>
                  </HoverCardContent>
                </HoverCard>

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
                  onChange={(e) => handleDateChange(e)}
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
