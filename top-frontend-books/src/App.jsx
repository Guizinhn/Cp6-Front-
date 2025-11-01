import { useState, useEffect } from 'react'
import Header from './components/Header'
import About from './components/About'
import BookList from './components/BookList'
import Contact from './components/Contact'

function App() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetch('https://raw.githubusercontent.com/prof-lucassilva/api-books/main/livros.json')
        const data = await response.json()
        setBooks(data)
        setLoading(false)
      } catch (error) {
        console.error('Erro ao carregar os livros:', error)
        setLoading(false)
      }
    }

    fetchBooks()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50">
      <Header />
      <main className="container mx-auto px-4 pt-32 pb-16">
        <About />
        <BookList books={books} loading={loading} />
        <Contact />
      </main>
      <footer className="bg-gray-800 text-white text-center py-6">
        <p className="text-sm">© 2024 Top Front-end Books</p>
      </footer>
    </div>
  )
}

export default App
