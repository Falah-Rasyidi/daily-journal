import type { JournalCoverProps } from "@/pages/JournalList"
import { PencilIcon, TrashIcon } from "lucide-react"
import { Link } from "react-router"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../ui/alert-dialog"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog"
import { Field, FieldGroup } from "../ui/field"
import { Label } from "../ui/label"
import { Input } from "../ui/input"
import { Button } from "../ui/button"
import { useState } from "react"
import { API_URL } from "@/lib/utils"

export default function JournalCover({
  setJournals,
  journalID,
  journalName,
  year,
}: JournalCoverProps) {
  const [editedName, setEditedName] = useState<string>(journalName)

  function handleEditJournal(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    console.log("id: " + journalID + ", name: " + editedName)
    fetch(`${API_URL}/journal/${journalID}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        journalName: editedName,
      }),
    }).then((response) => {
      switch (response.status) {
        case 200:
          setJournals((prev) =>
            prev.map((journal) =>
              journal.journalID === journalID
                ? { ...journal, journalName: editedName }
                : journal
            )
          )
      }
    })
  }
  function handleDeleteJournal() {
    fetch(`${API_URL}/journal/${journalID}`, {
      method: "DELETE",
    }).then((_) =>
      setJournals((prev) =>
        prev.filter((journal) => journal.journalID !== journalID)
      )
    )
  }

  return (
    <>
      <div className="journal-buttons flex">
        <Link
          key={journalID}
          to={`/journal/${journalID}`}
          state={{ year: year }}
        >
          <div className="book">
            <div
              className="book-cover"
              style={{
                backgroundImage: `url("https://images.unsplash.com/photo-1571829604981-ea159f94e5ad?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D")`,
              }}
            >
              <div className="effect"></div>
              <div className="light-effect"></div>
            </div>
            <div className="book-inside"></div>
          </div>
          <p className="mt-1 text-center">{journalName}</p>
        </Link>
        <div className="btn">
          <Dialog>
            <form
              id={`editjournal-${journalID}`}
              onSubmit={(e) => {
                handleEditJournal(e)
              }}
            >
              <DialogTrigger
                render={
                  <button type="button">
                    <PencilIcon id="edit" />
                  </button>
                }
              />
              <DialogContent className="sm:max-w-sm">
                <DialogHeader>
                  <DialogTitle>Edit journal name</DialogTitle>
                </DialogHeader>
                <FieldGroup>
                  <Field>
                    <Label htmlFor="name-1">Name</Label>
                    <Input
                      id="name-1"
                      name="name"
                      value={editedName}
                      onChange={(e) => setEditedName(e.target.value)}
                    />
                  </Field>
                </FieldGroup>
                <DialogFooter>
                  <DialogClose
                    render={<Button variant="outline">Cancel</Button>}
                  />
                  <Button type="submit" form={`editjournal-${journalID}`}>
                    Save changes
                  </Button>
                </DialogFooter>
              </DialogContent>
            </form>
          </Dialog>

          <AlertDialog>
            <AlertDialogTrigger
              render={
                <button type="button">
                  <TrashIcon id="delete" />
                </button>
              }
            />
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete
                  your journal from our servers.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={() => handleDeleteJournal()}>
                  Continue
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </>
  )
}
