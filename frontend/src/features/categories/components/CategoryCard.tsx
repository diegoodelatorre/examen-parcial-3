import type { Category } from '../types'

export function CategoryCard({ category }: { category: Category }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-stone-200 bg-white">

      <div className="flex flex-1 flex-col gap-3 p-4">
        <h2 className="break-words text-lg font-semibold">{category.name}</h2>
        <p className="break-words text-sm text-slate-600">{category.description}</p>
      </div>
    </article>
  )
}
