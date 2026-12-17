import { TrashIcon } from "lucide-react"
import { Checkbox } from "../ui/checkbox"
import { Field } from "../ui/field"
import { InputGroup, InputGroupAddon, InputGroupInput } from "../ui/input-group"
import { Label } from "../ui/label"
import { Button } from "../ui/button"
import type { ChecklistItem, JournalContentProps } from "@/pages/Journal"

export default function JournalChecklist({
  setJournalPages,
  journalPageID,
  checklist,
}: JournalContentProps) {
  // Create
  function createListItem(journalPageID: number) {
    fetch(`http://localhost:5219/pages/${journalPageID}/checklist`, {
      method: "POST",
    })
      .then((response) => response.json())
      .then((data) => {
        const newItem: ChecklistItem = {
          journalPageID: journalPageID,
          checklistItemID: data.id,
          checked: false,
          text: "",
        }
        setJournalPages((prev) =>
          prev.map((page) =>
            page.journalPageID === journalPageID
              ? { ...page, checklist: [...page.checklist, newItem] }
              : page
          )
        )
      })
  }

  // Update
  function updateListItemCheckbox(
    journalPageID: number,
    itemIdx: number,
    e: boolean
  ) {
    setJournalPages((prev) =>
      prev.map((page) => {
        if (page.journalPageID !== journalPageID) return page

        return {
          ...page,
          checklist: page.checklist.map((item, index) =>
            index === itemIdx ? { ...item, checked: e } : item
          ),
        }
      })
    )
  }
  function updateListItemText(
    journalPageID: number,
    itemIdx: number,
    e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>
  ) {
    setJournalPages((prev) =>
      prev.map((page) => {
        if (page.journalPageID !== journalPageID) return page

        return {
          ...page,
          checklist: page.checklist.map((item, index) =>
            index === itemIdx ? { ...item, text: e.target.value } : item
          ),
        }
      })
    )
  }

  // Delete
  function deleteListItem(journalPageID: number, checklistItemID: number) {
    fetch(
      `http://localhost:5219/pages/${journalPageID}/checklist/${checklistItemID}`,
      {
        method: "DELETE",
      }
    ).then((response) => {
      if (response.ok) {
        setJournalPages((prev) =>
          prev.map((page) =>
            page.journalPageID === journalPageID
              ? {
                  ...page,
                  checklist: page.checklist.filter(
                    (item) => item.checklistItemID !== checklistItemID
                  ),
                }
              : page
          )
        )
      }
    })
  }

  return (
    <>
      <div className="sticky top-50 flex h-[15cm] w-[6cm] flex-col gap-2 rounded-r-md bg-white p-2 drop-shadow-xl">
        <Label>Checklist</Label>
        <Field orientation="vertical">
          {checklist.map((item, index) => (
            <Field key={index} orientation="horizontal">
              <Checkbox
                checked={item.checked}
                onCheckedChange={(value) =>
                  updateListItemCheckbox(journalPageID, index, value)
                }
                name="terms-checkbox"
              />
              <InputGroup>
                <InputGroupInput
                  value={item.text}
                  onChange={(e) => updateListItemText(journalPageID, index, e)}
                />
                <InputGroupAddon align="inline-end">
                  <button
                    onClick={() =>
                      deleteListItem(journalPageID, item.checklistItemID)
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
            onClick={() => createListItem(journalPageID)}
          >
            +
          </Button>
        </Field>
      </div>
    </>
  )
}
