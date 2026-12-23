import NewJournalCover from "@/components/journals/NewJournalCover"
import JournalCover from "../components/journals/JournalCover"
import { useEffect, useState } from "react"
import Navbar from "@/components/layout/Navbar"
import { API_URL } from "@/lib/utils"

export interface JournalCover {
  journalID: number
  journalName: string
  year: number
}
export type JournalCoverProps = JournalCover & {
  setJournals: React.Dispatch<React.SetStateAction<JournalCover[]>>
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
      <Navbar />
      <div className="mb-9 flex flex-wrap items-start justify-start gap-5 p-10">
        {journals.map((journal) => (
          <JournalCover {...journal} setJournals={setJournals} />
        ))}
        <NewJournalCover setJournals={setJournals} />
      </div>
    </>
  )
}
