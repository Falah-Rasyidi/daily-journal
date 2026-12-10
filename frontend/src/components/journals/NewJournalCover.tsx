import type { JournalCoverProps } from "@/pages/JournalList"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog"
import { Field, FieldDescription, FieldGroup, FieldLabel } from "../ui/field"
import { Input } from "../ui/input"
import { Button } from "../ui/button"
import { useState } from "react"

interface NewJournalCoverProps {
  setJournals: React.Dispatch<React.SetStateAction<JournalCoverProps[]>>
}
interface CreateJournalCoverDto {
  userId: number
  journalName: string
}

export default function NewJournalCover({ setJournals }: NewJournalCoverProps) {
  const [open, setOpen] = useState<boolean>(false)
  const [newJournal, setNewJournal] = useState<CreateJournalCoverDto>({
    userId: parseInt(localStorage.getItem("id") ?? "-1", 10),
    journalName: "",
  })
  const [errors, setErrors] = useState({
    journalName: "",
  })

  function handleOnSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()

    // easy to check errors
    if (newJournal.journalName.trim().length === 0)
      setErrors({ journalName: "Please input a journal name" })
    if (newJournal.journalName.length > 16)
      setErrors({
        journalName: "Journal name cannot exceed 16 characters",
      })

    // stop if any easy to check errors are present
    if (!Object.values(errors).every((value) => value === "")) return

    fetch("http://localhost:5219/journal", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newJournal),
    }).then(async (response) => {
      const data = await response.json()

      switch (response.status) {
        case 200:
          setJournals((prev) => [
            ...prev,
            {
              userID: Number(localStorage.getItem("id")),
              journalID: parseInt(data.id),
              journalName: newJournal.journalName,
            },
          ])
          setOpen(false)
          break
        case 404:
          setErrors({ journalName: data.message })
          break
      }
    })
  }

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <form id="createJournal" onSubmit={(e) => handleOnSubmit(e)}>
          <DialogTrigger>
            <div className="flex h-[148mm] w-[105mm] items-center justify-center bg-white text-7xl">
              +
            </div>
          </DialogTrigger>
          <DialogContent className="sm:max-w-sm">
            <DialogHeader>
              <DialogTitle>Create a New Journal</DialogTitle>
            </DialogHeader>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="journal-name">Journal Name</FieldLabel>
                <Input
                  id="journal-nam"
                  name="name"
                  value={newJournal.journalName}
                  onChange={(e) =>
                    setNewJournal({
                      ...newJournal,
                      journalName: e.target.value,
                    })
                  }
                  {...(errors.journalName && { "aria-invalid": true })}
                />
                {errors.journalName && (
                  <FieldDescription>{errors.journalName}</FieldDescription>
                )}
              </Field>
            </FieldGroup>
            <DialogFooter>
              <DialogClose render={<Button variant="outline">Cancel</Button>} />
              <Button type="submit" form="createJournal">
                Create
              </Button>
            </DialogFooter>
          </DialogContent>
        </form>
      </Dialog>
    </>
  )
}
