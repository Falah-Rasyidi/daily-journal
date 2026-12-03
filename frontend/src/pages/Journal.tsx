import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useEditor, EditorContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"

export default function Journal() {
  const bodyEditor = useEditor({
    extensions: [StarterKit],
  })
  const bodyEditor2 = useEditor({
    extensions: [StarterKit],
  })

  return (
    <>
      <div className="flex h-screen items-center justify-center gap-3">
        <Tabs className="flex items-center" orientation="vertical">
          <div className="h-[15cm] w-[6cm] rounded-md bg-white p-2">
            <TabsList className="w-full">
              <TabsTrigger value="test">Page</TabsTrigger>
              <TabsTrigger value="another">Page two</TabsTrigger>
            </TabsList>
          </div>
          <div className="flex flex-col">
            <TabsContent value="test">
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
            </TabsContent>
            <TabsContent value="another">
              <div className="journal-header">
                <div className="headers">
                  <input type="text" id="title" placeholder="Entry title" />
                  <input type="date" id="date" />
                </div>
              </div>
              <div className="journal-body flex gap-3">
                <EditorContent
                  editor={bodyEditor2}
                  className="body-editor font-[PT_Serif]"
                />
              </div>
            </TabsContent>
          </div>
          <div className="h-[15cm] w-[6cm] rounded-md bg-white"></div>
        </Tabs>
      </div>
    </>
  )
}
