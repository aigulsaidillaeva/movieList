import { useAtomValue } from "jotai"
import type React from "react"
import { booksAtom } from "../model/bookAtom"
import BookCard from "./BookCard"

const BookList:React.FC = () => {
    const books=useAtomValue(booksAtom)

    if(books.length===0){
        return <div>No books available.</div>}


  return (
    <div>BookList
         {books.map((b) => (
        <BookCard key={b.id} book={b} />
      ))}
    </div>
  )
}

export default BookList