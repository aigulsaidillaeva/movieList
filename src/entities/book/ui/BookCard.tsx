import { useAtom, useSetAtom } from "jotai"
import { editBookAtom, removeBookAtom, type Book } from "../model/bookAtom"


type Props ={ book:Book}

const BookCard:React.FC<Props> = ({book}) => {
  const removeBook=useSetAtom(removeBookAtom)
  const editBook=useSetAtom(editBookAtom)
  return (
   <div style={{ border: '1px solid #ddd', borderRadius: 12, padding: 12 }}>
      <h3 style={{ margin: 0 }}>{book.title}</h3>
      <p style={{ margin: '6px 0' }}>
        <strong>Author:</strong> {book.author}
      </p>
      <p style={{ margin: '6px 0' }}>
        <strong>Genre:</strong> {book.genre}
      </p>
      <p style={{ margin: '6px 0' }}>
        <strong>Status:</strong> {book.read ? 'Read' : 'Unread'}
      </p>
      <button onClick={()=>removeBook(book.id)}>удалить </button>
      <button onClick={()=>editBook({...book,title:book.title+ '(updated)'})}>edit</button>
    </div>
  )
}

export default BookCard