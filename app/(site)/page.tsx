"use client"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-neutral-900 text-white">
      <div className="container mx-auto px-4 py-8 space-y-6">
        <h1 className="text-3xl font-black">Short-Stop</h1>
        <p className="text-sm text-muted-foreground">トップページを一時的に簡易表示にしています。</p>
        <div className="grid gap-3 md:grid-cols-2">
          <a href="/ranking/avg" className="border p-4 hover:bg-accent hover:text-accent-foreground transition-colors">打率ランキングを見る</a>
          <a href="/ranking/era" className="border p-4 hover:bg-accent hover:text-accent-foreground transition-colors">防御率ランキングを見る</a>
        </div>
      </div>
    </div>
  )
}
