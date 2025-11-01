const BookCard = ({ book }) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
      <div className="relative">
        <img
          src={book.imagem}
          alt={book.titulo}
          className="w-full h-56 object-cover"
        />
      </div>

      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">
          {book.titulo}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {book.resumo}
        </p>
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <span className="text-blue-600 font-semibold text-xs">
            ID: {book.id}
          </span>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors text-sm font-medium">
            Ler Mais
          </button>
        </div>
      </div>
    </div>
  )
}

export default BookCard
