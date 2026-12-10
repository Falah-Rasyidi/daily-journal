import NewJournalCover from "@/components/journals/NewJournalCover"
import JournalCover from "../components/journals/JournalCover"
import { useEffect, useState } from "react"

export interface JournalCover {
  journalID: number
  journalName: string
}
export type JournalCoverProps = JournalCover & {
  setJournals: React.Dispatch<React.SetStateAction<JournalCoverProps[]>>
}

export default function JournalList() {
  const [journals, setJournals] = useState<JournalCoverProps[]>([])

  useEffect(() => {
    if (localStorage.getItem("id")) {
      fetch(`http://localhost:5219/journal/${localStorage.getItem("id")}`)
        .then((response) => response.json())
        .then((data) => {
          console.log(data)
          setJournals(data)
        })
    }
  }, [])

  return (
    <>
      <div className="mb-9 flex flex-wrap items-start justify-start gap-5 p-10">
        {journals.map((journal) => (
          <JournalCover {...journal} setJournals={setJournals} />
        ))}
        <NewJournalCover setJournals={setJournals} />
      </div>
    </>
  )
}
