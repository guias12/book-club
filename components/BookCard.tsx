import Link from "next/link"

export default function BookCard({ book }: any) {

  return (

    <Link href={`/book/${book.id}`}>

      <div className="h-[440px] flex flex-col bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden shadow-lg hover:shadow-indigo-500/20 hover:-translate-y-1 transition">

        <div className="aspect-[2/3] overflow-hidden">

          <img
            src={book.cover}
            className="w-full h-full object-cover"
          />

        </div>

        <div className="p-4 flex flex-col flex-1">

          <h2 className="text-zinc-100 font-semibold text-lg mb-1">
            {book.title}
          </h2>

          <p className="text-zinc-400 text-sm">
            {book.author}
          </p>

          <p className="text-zinc-500 text-xs mt-auto">
            {book.year}
          </p>

          <p className="text-indigo-400 text-sm mt-2">
            Indicado por: {book.recommendedBy}
          </p>

        </div>

      </div>

    </Link>
  )
}