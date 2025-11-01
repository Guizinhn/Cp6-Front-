const Contact = () => {
  return (
    <section id="contact" className="mb-16 text-center">
      <h2 className="text-4xl font-bold text-gray-800 mb-4">
        Entre em Contato
      </h2>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
        Para sugestões ou recomendações de livros, entre em contato:
      </p>
      <a
        href="mailto:frontbooks@example.com"
        className="inline-block bg-blue-600 text-white px-8 py-3 rounded-md hover:bg-blue-700 transition-colors font-medium"
      >
        Enviar Email
      </a>
    </section>
  )
}

export default Contact
