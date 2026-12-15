import type { Activity } from "@/pages/Journal"
import { ActivityCalendar } from "react-activity-calendar"
import { useLocation } from "react-router"

export default function JournalMoodTracker() {
  const location = useLocation()
  const state = location.state as Activity[]

  return (
    <>
      <ActivityCalendar
        data={state}
        maxLevel={5}
        blockMargin={0}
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
        weekStart={1}
      />
    </>
  )
}
