"use client"

import { useEffect,useState } from "react"
import { supabase } from "../lib/supabase"

export default function ReviewList({ bookId }: any){

  const [reviews,setReviews] = useState<any[]>([])

  async function loadReviews(){

    const { data } = await supabase
      .from("reviews")
      .select("*")
      .eq("book_id",bookId)
      .order("created_at",{ascending:false})

    setReviews(data || [])
  }

  useEffect(()=>{
    loadReviews()
  },[])

  return(

    <div>

      <h2 className="text-2xl font-semibold mb-6">
        Avaliações
      </h2>

      <div className="space-y-4">

        {reviews.map((r)=>(

          <div
            key={r.id}
            className="bg-zinc-900 border border-zinc-800 rounded-xl p-5"
          >

            <div className="flex justify-between mb-2">

              <span className="font-semibold text-zinc-100">
                {r.user_name}
              </span>

              <span className="text-indigo-400 font-bold">
                {r.rating}/10
              </span>

            </div>

            <p className="text-zinc-300">
              {r.comment}
            </p>

          </div>

        ))}

      </div>

    </div>
  )
}