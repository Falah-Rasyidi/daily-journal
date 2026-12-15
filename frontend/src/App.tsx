import { BrowserRouter, Route, Routes } from "react-router"
import JournalList from "./pages/JournalList"
import Navbar from "./components/layout/Navbar"
import Journal from "./pages/Journal"
import JournalMoodTracker from "./components/journals/JournalMoodTracker"

export function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<JournalList />} />
          <Route path="/journal/:id" element={<Journal />} />
          <Route path="/moodtracker" element={<JournalMoodTracker />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
