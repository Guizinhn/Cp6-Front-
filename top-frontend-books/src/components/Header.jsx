const Header = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-blue-500 to-cyan-400 shadow-xl border-b-4 border-blue-600">
      <div className="container mx-auto px-4 py-5 flex justify-between items-center">
        <h1 className="text-3xl font-extrabold text-white tracking-tight drop-shadow-md">
          Top Front-end Books
        </h1>
        <nav className="hidden md:flex gap-10">
          <button
            onClick={() => scrollToSection('about')}
            className="text-white hover:bg-white/20 hover:text-yellow-300 font-semibold px-4 py-2 rounded transition-all duration-200"
          >
            Sobre
          </button>
          <button
            onClick={() => scrollToSection('books')}
            className="text-white hover:bg-white/20 hover:text-yellow-300 font-semibold px-4 py-2 rounded transition-all duration-200"
          >
            Livros
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="text-white hover:bg-white/20 hover:text-yellow-300 font-semibold px-4 py-2 rounded transition-all duration-200"
          >
            Contato
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Header
