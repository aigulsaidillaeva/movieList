import { SearchInput } from '../features/bookSearch/ui/SearchInput'
import { GenreFilter } from '../features/bookFilter/ui/GenreFilter'
import BookList from '../entities/book/ui/BookList'
import { AddBookForm } from '../features/addBook/ui/AddBookForm'

const App = () => {
  return (
    <div>
      <h1>Library App</h1>
      <AddBookForm/>
      <SearchInput/>
      <GenreFilter/>
      <BookList/>
    </div>
  )
}

export default App