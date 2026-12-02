import NewJournalCover from "@/components/journals/NewJournalCover"
import JournalCover from "../components/journals/JournalCover"

export default function JournalList() {
  return (
    <>
      <div className="flex items-center justify-center gap-5 p-10">
        <JournalCover url="https://images.unsplash.com/photo-1773761193222-4ad3b5ac23dc?q=80&w=711&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" />
        <JournalCover url="https://images.unsplash.com/photo-1653299832314-5d3dc1e5a83c?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" />
        <JournalCover url="https://images.unsplash.com/photo-1534312527009-56c7016453e6?q=80&w=2127&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" />
        <NewJournalCover />
      </div>
    </>
  )
}
