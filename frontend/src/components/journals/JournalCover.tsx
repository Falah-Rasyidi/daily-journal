import { Link } from "react-router"

interface JournalCover {
  id: number
  url: string
}

export default function JournalCover({ id }: JournalCover) {
  return (
    <>
      <Link key={id} to={`/journal/${id}`}>
        <div className="book">
          <div
            className="book-cover"
            style={{
              backgroundImage: `url("https://images.unsplash.com/photo-1571829604981-ea159f94e5ad?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D")`,
            }}
          >
            <div className="effect"></div>
            <div className="light-effect"></div>
          </div>
          <div className="book-inside"></div>
        </div>
      </Link>
    </>
  )
}
