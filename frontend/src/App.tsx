import { BrowserRouter, Route, Routes } from "react-router"
import JournalList from "./pages/JournalList"
import Journal from "./pages/Journal"
import NotSignedIn from "./pages/NotSignedIn"
import { ProtectedRoute } from "./lib/ProtectedRoute"

export function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<NotSignedIn />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/list" element={<JournalList />} />
            <Route path="/journal/:id" element={<Journal />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
