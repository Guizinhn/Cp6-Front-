import BookCard from './BookCard'

const BookList = ({ books, loading }) => {
  if (loading) {
    return (
      <section id="books" className="mb-16">
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Carregando livros...</p>
        </div>
      </section>
    )
  }

  return (
    <section id="books" className="mb-20">
      <h2 className="text-4xl font-bold text-gray-800 text-center mb-12">
        Livros em Destaque
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </section>
  )
}

export default BookList
