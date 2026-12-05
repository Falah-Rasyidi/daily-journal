import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field } from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { EditorContent, Editor } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import { TrashIcon } from "lucide-react"
import { useEffect, useRef, useState } from "react"

interface JournalPage {
  // Page
  id: string
  title: string
  date: string
  editor: Editor

  // Checklist
  checklist: ListItem[]
}
interface JournalPageDto {
  title: string
  date: string
  body: string
}
interface ListItem {
  pageId: string
  checked: boolean
  text: string
}

export default function Journal() {
  // Journal pages
  const [pages, setPages] = useState<JournalPage[]>([
    {
      id: crypto.randomUUID(),
      title: "New entry",
      date: "",
      editor: new Editor({
        extensions: [StarterKit],
      }),

      checklist: [],
    },
  ])

  const pagesRef = useRef<JournalPage[]>(pages)
  pagesRef.current = pages

  // Create journal page or list item
  function createJournalPage() {
    const newPage: JournalPage = {
      id: crypto.randomUUID(),
      title: "New entry",
      date: "",
      editor: new Editor({
        extensions: [StarterKit],
      }),

      checklist: [],
    }

    setPages((prev) => [...prev, newPage])
  }
  function createListItem(pageId: string) {
    const newListItem: ListItem = {
      pageId: pageId,
      checked: false,
      text: "",
    }

    setPages((prev) =>
      prev.map((page) =>
        page.id === pageId
          ? { ...page, checklist: [...page.checklist, newListItem] }
          : page
      )
    )
  }

  // Updating either the checkbox or item text
  function updateListItemCheckbox(
    pageIndex: number,
    itemIndex: number,
    e: boolean
  ) {
    setPages((currentPages) =>
      currentPages.map((page, index) => {
        if (index !== pageIndex) return page

        return {
          ...page,
          checklist: page.checklist.map((item, index) =>
            index === itemIndex ? { ...item, checked: e } : item
          ),
        }
      })
    )
  }
  function updateListItemText(
    pageIndex: number,
    itemIndex: number,
    e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>
  ) {
    setPages((currentPages) =>
      currentPages.map((page, index) => {
        if (index !== pageIndex) return page

        return {
          ...page,
          checklist: page.checklist.map((item, index) =>
            index === itemIndex ? { ...item, text: e.target.value } : item
          ),
        }
      })
    )
  }

  // Delete journal page or list item
  function deleteJournalPage(pageIndex: number) {
    if (!confirm("Delete this entry?")) return

    if (pagesRef.current.length === 1) {
      alert("Cannot delete last entry")
      return
    }

    setPages((prev) => prev.filter((_, index) => index !== pageIndex))
  }
  function deleteListItem(pageIndex: number, itemIndex: number) {
    setPages((prev) =>
      prev.map((page, index) =>
        index === pageIndex
          ? {
              ...page,
              checklist: page.checklist.filter(
                (_, index) => index !== itemIndex
              ),
            }
          : page
      )
    )
  }

  // Destroy editors when component unmounts
  useEffect(() => {
    return () => {
      const payload: JournalPageDto[] = []
      pagesRef.current.forEach((page) => {
        payload.push({
          title: page.title,
          date: page.date,
          body: page.editor.getText(),
        })
      })

      console.log("sending " + JSON.stringify(payload))
      fetch("http://localhost:5219/journalpage", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      })
    }
  }, [])

  return (
    <>
      <div className="flex h-screen items-center justify-center gap-3 bg-[url('assets/table.jpg')] bg-cover">
        <Tabs className="flex items-center" orientation="vertical">
          {/* Page list */}
          <div className="h-[15cm] w-[6cm] scrollbar-thin overflow-scroll overflow-x-hidden rounded-l-md bg-white p-2 drop-shadow-xl">
            <TabsList className="w-full gap-2">
              {pages.map((page, index) => (
                <TabsTrigger key={page.id} value={index} className="gap-2">
                  {page.title || "Untitled entry"}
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
          {pages.map((page, pageIndex) => (
            <TabsContent value={pageIndex}>
              <div className="flex items-center gap-3">
                {/* Journal page */}
                <div className="h-auto w-auto rounded-sm bg-[url('https://images.unsplash.com/photo-1653299832314-5d3dc1e5a83c?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D')] p-3 drop-shadow-xl/80">
                  <div className="flex flex-col">
                    <div className="journal-header">
                      <div className="headers">
                        <div className="flex justify-end pr-1">
                          <button onClick={() => deleteJournalPage(pageIndex)}>
                            <TrashIcon width="4mm" height="5mm" />
                          </button>
                        </div>
                        <div className="flex justify-between">
                          <input
                            type="text"
                            id={crypto.randomUUID()}
                            value={page.title}
                            onChange={(e) =>
                              setPages((prev) =>
                                prev.map((p) =>
                                  p.id === page.id
                                    ? { ...p, title: e.target.value }
                                    : p
                                )
                              )
                            }
                            className="text-[18px] outline-none"
                            placeholder="Entry title"
                          />
                          <input
                            type="date"
                            value={page.date}
                            onChange={(e) =>
                              setPages((prev) =>
                                prev.map((p) =>
                                  p.id === page.id
                                    ? { ...p, date: e.target.value }
                                    : p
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
                        editor={page.editor}
                        className="body-editor font-[PT_Serif]"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex h-[15cm] w-[6cm] flex-col gap-2 rounded-r-md bg-white p-2 drop-shadow-xl">
                  <Label>Checklist</Label>
                  <Field orientation="vertical">
                    {page.checklist.map((item, itemIndex) => (
                      <Field key={itemIndex} orientation="horizontal">
                        <Checkbox
                          checked={item.checked}
                          onCheckedChange={(value) =>
                            updateListItemCheckbox(pageIndex, itemIndex, value)
                          }
                          name="terms-checkbox"
                        />
                        <InputGroup>
                          <InputGroupInput
                            value={item.text}
                            onChange={(e) =>
                              updateListItemText(pageIndex, itemIndex, e)
                            }
                          />
                          <InputGroupAddon align="inline-end">
                            <button
                              onClick={() =>
                                deleteListItem(pageIndex, itemIndex)
                              }
                            >
                              <TrashIcon width="4mm" height="4mm" />
                            </button>
                          </InputGroupAddon>
                        </InputGroup>
                      </Field>
                    ))}
                    <Button
                      variant="outline"
                      onClick={() => createListItem(page.id)}
                    >
                      +
                    </Button>
                  </Field>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </>
  )
}
