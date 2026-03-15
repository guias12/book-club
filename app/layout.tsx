import "./globals.css"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Clube do Livro",
  description: "Sistema de avaliações do clube do livro",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {

  return (
    <html lang="pt-br" className="dark">

      <body className="bg-zinc-950 text-zinc-100 min-h-screen">

        <div className="min-h-screen flex flex-col">

          <header className="border-b border-zinc-800 bg-zinc-900">

            <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between">

              <h1 className="font-bold text-indigo-400 text-xl">
                📚 Clube do Livro
              </h1>

            </div>

          </header>

          <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-10">
            {children}
          </main>

        </div>

      </body>

    </html>
  )
}