import books from "../../../data/books.json"
import ReviewForm from "../../../components/ReviewForm"
import ReviewList from "../../../components/ReviewList"
import Link from "next/link"

export default async function BookPage({ params }: any) {

  const { id } = await params

  const book = books.find((b)=>b.id === id)

  if(!book) return <div>Livro não encontrado</div>

  return (

    <div>

      <Link
        href="/"
        className="text-indigo-400 hover:text-indigo-300 mb-6 inline-block"
      >
        ← Voltar para lista
      </Link>

      <div className="grid md:grid-cols-3 gap-10">

        <div>

          <img
            src={book.cover}
            className="rounded-xl shadow-lg"
          />

        </div>

        <div className="md:col-span-2">

          <h1 className="text-3xl font-bold mb-2">
            {book.title}
          </h1>

          <p className="text-zinc-400 mb-2">
            {book.author} • {book.year}
          </p>

          <p className="text-indigo-400 mb-6">
            Indicado por: {book.recommendedBy}
          </p>

          <p className="text-zinc-300 mb-8">
            {book.description}
          </p>

          <ReviewForm bookId={book.id}/>

          <ReviewList bookId={book.id}/>

        </div>

      </div>

    </div>
  )
}