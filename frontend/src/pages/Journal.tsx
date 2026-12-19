import JournalChecklist from "@/components/journals/JournalChecklist"
import JournalMoodTracker from "@/components/journals/JournalMoodTracker"
import JournalPage from "@/components/journals/JournalPage"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowBigLeft } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { Link, useParams } from "react-router"

export type JournalPage = {
  journalPageID: number
  title: string
  date: string
  body: string
  mood: number
  checklist: ChecklistItem[]
}
export type ChecklistItem = {
  journalPageID: number
  checklistItemID: number
  checked: boolean
  text: string
}

export type Activity = {
  date: string
  count: number
  level: number
}

export type JournalContentProps = JournalPage & {
  journalID: number
  setJournalPages: React.Dispatch<React.SetStateAction<JournalPage[]>>
  setDates: React.Dispatch<React.SetStateAction<Activity[]>>
}

export default function Journal() {
  const { id } = useParams<{ id: string }>()
  const [dates, setDates] = useState<Activity[]>([])
  const datesRef = useRef(dates)
  const [journalPages, setJournalPages] = useState<JournalPage[]>([])
  const journalPagesRef = useRef(journalPages)

  useEffect(() => {
    // fetch all this journal's pages
    fetch(`http://localhost:5219/journal/${id}/pages`)
      .then((response) => response.json())
      .then((data) => {
        // Check if there's any pages. If not, create one
        const pages: JournalPage[] = data
        if (pages.length === 0) {
          createJournalPage()
          return
        }

        setJournalPages(pages)
      })

    return () => {
      fetch(`http://localhost:5219/journal/${id}/pages`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(journalPagesRef.current),
      })
    }
  }, [])
  useEffect(() => {
    journalPagesRef.current = journalPages

    // create and populate dates array
    var emptyDates = getDates(2026)

    // lookup map for retrieved moods
    const backendLookup = new Map(
      journalPagesRef.current.map((page) => [
        page.date.split("T")[0],
        page.mood,
      ])
    )

    // merge dates
    setDates(
      emptyDates.map((day) => ({
        ...day,
        level: backendLookup.get(day.date) ?? day.level,
      }))
    )
  }, [journalPages])

  function createJournalPage() {
    fetch(`http://localhost:5219/journal/${id}/pages`, {
      method: "POST",
    })
      .then((response) => response.json())
      .then((data) => {
        setJournalPages((prev) => [
          ...prev,
          {
            journalPageID: data.id,
            title: "",
            date: new Date().toLocaleDateString("en-CA"),
            body: "",
            checklist: [],
            mood: 0,
          },
        ])
      })
  }
  function getDates(year: number) {
    const dates = []
    // Start at Jan 1 in UTC
    const current = new Date(Date.UTC(year, 0, 1))

    while (current.getUTCFullYear() === year) {
      // toISOString() returns "YYYY-MM-DDTHH:mm:ss.sssZ"
      dates.push({
        date: current.toISOString().slice(0, 10),
        count: 0,
        level: 0,
      })

      current.setUTCDate(current.getUTCDate() + 1)
    }

    return dates
  }

  return (
    <>
      <Link to="/">
        <div className="fixed top-3 left-3 rounded-md bg-white p-3 duration-100 ease-in-out hover:bg-gray-400">
          <ArrowBigLeft />
        </div>
      </Link>
      <div className="flex items-start justify-center gap-3 bg-[url('assets/wood-repeat.jpg')] bg-size-[875px_875px]">
        <Tabs className="flex" orientation="vertical">
          <div className="sticky top-50 h-[15cm] w-[6cm] scrollbar-thin overflow-scroll overflow-x-hidden rounded-l-md bg-white p-2 drop-shadow-xl">
            <JournalMoodTracker dates={dates} />
            <TabsList className="w-full gap-2">
              {journalPages.map((page, index) => (
                <TabsTrigger key={page.journalPageID} value={index}>
                  {page.title ||
                    page.date.split("T")[0].split("-").reverse().join("/")}
                </TabsTrigger>
              ))}
              <Button
                variant="outline"
                className="w-full"
                onClick={() => createJournalPage()}
              >
                +
              </Button>
            </TabsList>
          </div>
          {journalPages.map((page, index) => (
            <TabsContent key={page.journalPageID} value={index}>
              <div className="flex gap-3">
                <JournalPage
                  journalID={Number(id)}
                  setJournalPages={setJournalPages}
                  setDates={setDates}
                  {...page}
                />
                <JournalChecklist
                  journalID={Number(id)}
                  setJournalPages={setJournalPages}
                  setDates={setDates}
                  {...page}
                />
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </>
  )
}
