import { ActivityCalendar } from "react-activity-calendar"
import { Dialog, DialogContent, DialogTrigger } from "../ui/dialog"
import { Button } from "../ui/button"
import type { Activity } from "@/pages/Journal"

export default function JournalMoodTracker({ dates }: { dates: Activity[] }) {
  return (
    <>
      <Dialog>
        <DialogTrigger
          render={
            <Button className="mb-1 w-full bg-[#616850]">Mood calendar</Button>
          }
        />
        <DialogContent className="w-auto bg-[#EEEBE7]">
          <ActivityCalendar
            data={dates}
            maxLevel={5}
            blockMargin={2}
            blockRadius={0}
            blockSize={30}
            showTotalCount={false}
            theme={{
              light: [
                "#FFFAFB",
                "#F65F13",
                "#FFE500",
                "#A6E920",
                "#33ADFF",
                "#FF0AAD",
              ],
              dark: [
                "#FFFAFB",
                "#F65F13",
                "#FFE500",
                "#A6E920",
                "#33ADFF",
                "#FF0AAD",
              ],
            }}
            tooltips={{
              activity: {
                text: ({ date }) =>
                  `${new Date(date).toLocaleDateString("en-GB")}`,
                hoverRestMs: 100,
              },
            }}
            weekStart={1}
          />
        </DialogContent>
      </Dialog>
    </>
  )
}
