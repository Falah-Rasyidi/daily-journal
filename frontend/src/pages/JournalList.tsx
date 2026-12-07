import NewJournalCover from "@/components/journals/NewJournalCover"
import JournalCover from "../components/journals/JournalCover"
import { useEffect, useState } from "react"

export interface JournalCover {
  userID: number
  journalID: number
  journalName: string
}

export default function JournalList() {
  const [journals, setJournals] = useState<JournalCover[]>([])

  useEffect(() => {
    if (localStorage.getItem("id")) {
      fetch(`http://localhost:5219/journal/${localStorage.getItem("id")}`)
        .then((response) => response.json())
        .then((data) => {
          setJournals(data)
        })
    }
  }, [])

  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-5 p-10">
        {journals.map((journal) => (
          <JournalCover id={journal.journalID} url="" />
        ))}
        <NewJournalCover setJournals={setJournals} />
      </div>
    </>
  )
}
