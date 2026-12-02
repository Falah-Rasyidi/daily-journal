import { Link } from "react-router"

interface JournalCover {
  url: string
}

export default function JournalCover({ url }: JournalCover) {
  return (
    <>
      <Link to="/journal">
        <div className="book">
          <div
            className="book-cover"
            style={{ backgroundImage: `url("${url}")` }}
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
