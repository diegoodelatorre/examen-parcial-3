import { CategoryCard } from './CategoryCard'
import type { Category } from '../types'

export function CategoryContainer({ categories }: { categories: Category[] }) {
  return (
    <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {categories.map((category) => (
        <li
          key={category.id}
          id={`product-${category.id}`}
          tabIndex={-1}
          className="min-w-0 rounded-xl focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-teal-800"
        >
          <CategoryCard category={category} />
        </li>
      ))}
    </ul>
  )
}
