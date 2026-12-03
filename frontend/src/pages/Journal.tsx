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
      <div className="flex h-screen items-center justify-center gap-3">
        <Tabs className="flex items-center" orientation="vertical">
          <div className="h-[15cm] w-[6cm] scrollbar-thin overflow-scroll overflow-x-hidden rounded-l-md bg-white p-2">
            <TabsList className="w-full">
              {pages.map((page, index) => (
                <TabsTrigger value={index}>{page}</TabsTrigger>
              ))}
              <Button variant="outline">+</Button>
            </TabsList>
          </div>
          {pages.map((page, index) => (
            <TabsContent value={index}>
              <div className="flex items-center gap-3">
                <div className="flex flex-col">
                  <div className="journal-header">
                    <div className="headers">
                      <input type="text" id="title" placeholder="Entry title" />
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
                <div className="h-[15cm] w-[6cm] rounded-r-md bg-white p-2">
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
