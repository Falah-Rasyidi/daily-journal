import { BrowserRouter, Route, Routes } from "react-router"
import JournalList from "./pages/JournalList"
import Journal from "./pages/Journal"

export function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<JournalList />} />
          <Route path="/journal/:id" element={<Journal />} />

          <Route path="*" element={<JournalList />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
