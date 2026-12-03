import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { EditorContent, Editor } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import { useEffect, useRef, useState } from "react"

interface JournalPage {
  id: string
  title: string
  date: string
  editor: Editor
}
interface JournalPageProps {
  editor: Editor
}

function JournalPage({ editor }: JournalPageProps) {
  return (
    <div className="journal-body flex gap-3">
      <EditorContent editor={editor} className="body-editor font-[PT_Serif]" />
    </div>
  )
}

export default function Journal() {
  const [pages, setPages] = useState<JournalPage[]>([])
  const pagesRef = useRef<JournalPage[]>(pages)
  pagesRef.current = pages

  const lists: number[] = []

  function createJournalPage() {
    const newPage: JournalPage = {
      id: crypto.randomUUID(),
      title: "New entry",
      date: "",
      editor: new Editor({
        extensions: [StarterKit],
      }),
    }

    setPages((prev) => [...prev, newPage])
  }

  useEffect(() => {
    return () => {
      pagesRef.current.forEach((page) => {
        page.editor.destroy()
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
          {pages.map((page, index) => (
            <TabsContent value={index}>
              <div className="flex items-center gap-3">
                {/* Journal page */}
                <div className="h-auto w-auto rounded-sm bg-[url('https://images.unsplash.com/photo-1653299832314-5d3dc1e5a83c?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D')] p-3 drop-shadow-xl/80">
                  <div className="flex flex-col">
                    <div className="journal-header">
                      <div className="headers">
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
                    <JournalPage editor={page.editor} />
                  </div>
                </div>
                <div className="h-[15cm] w-[6cm] rounded-r-md bg-white p-2 drop-shadow-xl">
                  <Field orientation="vertical">
                    {Array.from({ length: lists[index] }, (_, __) => (
                      <Field orientation="horizontal">
                        <Checkbox id={index.toString()} name="terms-checkbox" />
                        <Input />
                      </Field>
                    ))}
                    <Button variant="outline">+</Button>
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
