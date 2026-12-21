import JournalChecklist from "@/components/journals/JournalChecklist"
import JournalMoodTracker from "@/components/journals/JournalMoodTracker"
import JournalPage from "@/components/journals/JournalPage"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { getDates } from "@/lib/utils"
import { ArrowBigLeft } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { Link, useLocation, useParams } from "react-router"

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
  year: string
  setJournalPages: React.Dispatch<React.SetStateAction<JournalPage[]>>
  setDates: React.Dispatch<React.SetStateAction<Activity[]>>
}

export default function Journal() {
  const location = useLocation()
  const state = location.state

  const { id } = useParams<{ id: string }>()
  const [dates, setDates] = useState<Activity[]>(getDates(parseInt(state.year)))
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
  }, [])
  useEffect(() => {
    journalPagesRef.current = journalPages

    // lookup map for retrieved moods
    const backendLookup = new Map(
      journalPagesRef.current.map((page) => [
        page.date.split("T")[0],
        page.mood,
      ])
    )

    // merge dates
    setDates((prev) =>
      prev.map((day) => ({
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
            date: new Date(state.year, 0, 1).toLocaleDateString("en-CA"),
            body: "",
            checklist: [],
            mood: 0,
          },
        ])
      })
  }

  return (
    <>
      <Link to="/list">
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
                  year={state.year}
                  setJournalPages={setJournalPages}
                  setDates={setDates}
                  {...page}
                />
                <JournalChecklist
                  journalID={Number(id)}
                  year={state.year}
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
