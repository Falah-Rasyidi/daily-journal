import { Link } from "react-router"
import { Button } from "../ui/button"

export default function Navbar() {
  return (
    <>
      <nav className="flex items-center justify-center gap-3 bg-[#616850] p-3">
        <Link to="/">
          <h1 className="font-[PT_Serif] text-3xl text-white">Daily Journal</h1>
        </Link>
        <div className="flex gap-2">
          <Button variant={"outline"}>Login</Button>
          <Button variant={"outline"}>Sign-up</Button>
        </div>
      </nav>
    </>
  )
}
