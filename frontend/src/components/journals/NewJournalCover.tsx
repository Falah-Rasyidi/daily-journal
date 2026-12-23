import type { JournalCover } from "@/pages/JournalList"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog"
import { Field, FieldDescription, FieldGroup, FieldLabel } from "../ui/field"
import { Input } from "../ui/input"
import { Button } from "../ui/button"
import { useState } from "react"
import { API_URL } from "@/lib/utils"

interface CreateJournalCoverDto {
  userId: number
  journalName: string
  year: number
}

export default function NewJournalCover({
  setJournals,
}: {
  setJournals: React.Dispatch<React.SetStateAction<JournalCover[]>>
}) {
  const [open, setOpen] = useState<boolean>(false)
  const [newJournal, setNewJournal] = useState<CreateJournalCoverDto>({
    userId: parseInt(localStorage.getItem("id") ?? "-1", 10),
    journalName: "",
    year: new Date().getFullYear(),
  })
  const [errors, setErrors] = useState({
    journalName: "",
    year: "",
  })

  function handleOnSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()

    // journal name errors
    if (newJournal.journalName.trim().length === 0)
      setErrors((prev) => ({
        ...prev,
        journalName: "Please input a journal name",
      }))
    else if (newJournal.journalName.length > 16)
      setErrors((prev) => ({
        ...prev,
        journalName: "Journal name cannot exceed 16 characters",
      }))
    else setErrors((prev) => ({ ...prev, journalName: "" }))

    // year errors
    if (!Number.isFinite(newJournal.year))
      setErrors((prev) => ({ ...prev, year: "Journal year must be a number" }))
    else if (newJournal.year < 1900 || newJournal.year > 2100)
      setErrors((prev) => ({
        ...prev,
        year: "Journal year must be between 1900 and 2100",
      }))
    else setErrors((prev) => ({ ...prev, year: "" }))

    // stop if any easy to check errors are present
    if (!Object.values(errors).every((value) => value === "")) return

    fetch(`${API_URL}/journal`, {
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
              journalID: parseInt(data.id),
              journalName: newJournal.journalName,
              year: newJournal.year,
            },
          ])
          setOpen(false)
          break
        case 404:
          setErrors((prev) => ({ ...prev, journalName: data.message }))
          break
      }
    })
  }

  return (
    <>
      {localStorage.getItem("id") ? (
        <Dialog open={open} onOpenChange={setOpen}>
          <form id="createJournal" onSubmit={(e) => handleOnSubmit(e)}>
            <DialogTrigger
              render={
                <div className="flex h-[148mm] w-[105mm] items-center justify-center bg-white text-7xl">
                  +
                </div>
              }
            />
            <DialogContent className="sm:max-w-sm">
              <DialogHeader>
                <DialogTitle>Create a New Journal</DialogTitle>
              </DialogHeader>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="journal-name">Journal Name</FieldLabel>
                  <Input
                    id="journal-name"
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
                <Field>
                  <FieldLabel htmlFor="journal-year">Year</FieldLabel>
                  <Input
                    id="journal-year"
                    type="number"
                    value={newJournal.year}
                    onChange={(e) =>
                      setNewJournal({
                        ...newJournal,
                        year: parseInt(e.target.value),
                      })
                    }
                    min="1900"
                    max="2100"
                    step="1"
                    placeholder="YYYY"
                  />
                  {errors.year && (
                    <FieldDescription>{errors.year}</FieldDescription>
                  )}
                </Field>
              </FieldGroup>
              <DialogFooter>
                <DialogClose
                  render={<Button variant="outline">Cancel</Button>}
                />
                <Button type="submit" form="createJournal">
                  Create
                </Button>
              </DialogFooter>
            </DialogContent>
          </form>
        </Dialog>
      ) : (
        <Dialog>
          <DialogTrigger
            render={
              <div className="flex h-[148mm] w-[105mm] items-center justify-center bg-white text-7xl">
                +
              </div>
            }
          />
          <DialogContent className="sm:max-w-sm">
            <DialogHeader>
              <DialogTitle>Create Account or Sign-in</DialogTitle>
            </DialogHeader>
            Please create an account or sign-in to access your journals
          </DialogContent>
        </Dialog>
      )}
    </>
  )
}
