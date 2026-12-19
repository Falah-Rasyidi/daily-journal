import Navbar from "@/components/layout/Navbar"

export default function NotSignedIn() {
  return (
    <>
      <Navbar />
      <div className="flex h-150 items-center justify-center">
        <p className="font-serif text-2xl">
          Sign-in or create an account to create and save journals
        </p>
      </div>
    </>
  )
}
