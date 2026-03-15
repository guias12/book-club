"use client"

import { useState } from "react"
import { supabase } from "../lib/supabase"
import { useRouter } from "next/navigation"

export default function ReviewForm({ bookId }: any){

  const router = useRouter()

  const [name,setName] = useState("")
  const [rating,setRating] = useState("")
  const [comment,setComment] = useState("")
  const [loading,setLoading] = useState(false)

  async function submitReview(){

    const ratingNumber = Number(rating)

    if(ratingNumber < 0 || ratingNumber > 10){
      alert("A nota deve estar entre 0 e 10")
      return
    }

    setLoading(true)

    await supabase.from("reviews").insert({
      book_id: bookId,
      user_name: name,
      rating: ratingNumber,
      comment
    })

    setLoading(false)

    location.reload() // recarrega dados da página
  }

  return(

    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mb-10">

      <h2 className="text-xl font-semibold mb-6 text-indigo-400">
        Avaliar livro
      </h2>

      <div className="space-y-4">

        <input
          placeholder="Seu nome"
          value={name}
          onChange={(e)=>setName(e.target.value)}
          className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-zinc-100 placeholder-zinc-500 focus:border-indigo-500 outline-none"
        />

        <input
          type="number"
          min="0"
          max="10"
          placeholder="Nota (0 a 10)"
          value={rating}
          onChange={(e)=>setRating(e.target.value)}
          className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-zinc-100 placeholder-zinc-500 focus:border-indigo-500 outline-none"
        />

        <textarea
          placeholder="Comentário sobre o livro"
          value={comment}
          onChange={(e)=>setComment(e.target.value)}
          className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-3 py-2 text-zinc-100 placeholder-zinc-500 focus:border-indigo-500 outline-none"
        />

        <button
          onClick={submitReview}
          disabled={loading}
          className="bg-indigo-600 hover:bg-indigo-500 px-5 py-2 rounded-lg font-medium transition flex items-center gap-2 disabled:opacity-50"
        >

          {loading && (
            <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
          )}

          {loading ? "Enviando..." : "Enviar avaliação"}

        </button>

      </div>

    </div>
  )
}