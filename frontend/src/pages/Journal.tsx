import JournalChecklist from "@/components/journals/JournalChecklist"
import JournalPage from "@/components/journals/JournalPage"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useEffect, useRef, useState } from "react"
import { Link, useParams } from "react-router"

export interface JournalPage {
  journalPageID: number
  title: string
  date: string
  body: string
  mood: number
  checklist: ChecklistItem[]
}
export interface ChecklistItem {
  journalPageID: number
  checklistItemID: number
  checked: boolean
  text: string
}

export type JournalContentProps = JournalPage & {
  journalID: number
  setJournalPages: React.Dispatch<React.SetStateAction<JournalPage[]>>
}

export default function Journal() {
  const { id } = useParams<{ id: string }>()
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

  return (
    <>
      <div className="flex items-start justify-center gap-3 bg-[url('assets/table.jpg')] bg-contain">
        <Tabs className="flex" orientation="vertical">
          <div className="sticky top-50 h-[15cm] w-[6cm] scrollbar-thin overflow-scroll overflow-x-hidden rounded-l-md bg-white p-2 drop-shadow-xl">
            <Link to="/moodtracker">mood tracker</Link>
            <TabsList className="w-full gap-2">
              {journalPages.map((page, index) => (
                <TabsTrigger key={page.journalPageID} value={index}>
                  {page.title || "New entry"}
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
                  {...page}
                />
                <JournalChecklist
                  journalID={Number(id)}
                  setJournalPages={setJournalPages}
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
