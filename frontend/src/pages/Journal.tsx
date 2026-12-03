import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useEditor, EditorContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"

export default function Journal() {
  const bodyEditor = useEditor({
    extensions: [StarterKit],
  })

  const pages: string[] = []
  for (let i = 0; i < 10; i++) {
    pages.push(`Page ${i}`)
  }
  const lists: number[] = []
  for (let i = 0; i < 10; i++) {
    lists.push(Math.random() * (11 - 1) + 1)
  }

  return (
    <>
      <div className="flex h-screen items-center justify-center gap-3 bg-[url('assets/table.jpg')] bg-cover">
        <Tabs className="flex items-center" orientation="vertical">
          <div className="h-[15cm] w-[6cm] scrollbar-thin overflow-scroll overflow-x-hidden rounded-l-md bg-white p-2 drop-shadow-xl">
            <TabsList className="w-full">
              {pages.map((page, index) => (
                <TabsTrigger value={index}>{page}</TabsTrigger>
              ))}
              <Button variant="outline">+</Button>
            </TabsList>
          </div>
          {pages.map((_, index) => (
            <TabsContent value={index}>
              <div className="flex items-center gap-3">
                <div className="h-auto w-auto rounded-sm bg-[url('https://images.unsplash.com/photo-1653299832314-5d3dc1e5a83c?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D')] p-3 drop-shadow-xl/80">
                  <div className="flex flex-col">
                    <div className="journal-header">
                      <div className="headers">
                        <input
                          type="text"
                          id="title"
                          placeholder="Entry title"
                        />
                        <input type="date" id="date" />
                      </div>
                    </div>
                    <div className="journal-body flex gap-3">
                      <EditorContent
                        editor={bodyEditor}
                        className="body-editor font-[PT_Serif]"
                      />
                    </div>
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
