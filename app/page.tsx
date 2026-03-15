import books from "../data/books.json"
import BookCard from "../components/BookCard"

export default function Home() {

  return (

    <div>

      <div className="mb-10">

        <h1 className="text-4xl font-bold mb-2">
          Livros do clube
        </h1>

        <p className="text-zinc-400">
          Veja os livros já lidos e avalie cada um deles.
        </p>

      </div>

      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-8">

        {books.map((book)=>(
          <BookCard key={book.id} book={book}/>
        ))}

      </div>

    </div>

  )
}