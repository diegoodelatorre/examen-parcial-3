import { useEffect, useState } from 'react'
import { Spinner } from './components/atoms/Spinner'
import { Pagination } from './components/molecules/Pagination'
import { Carousel } from './components/organisms/Carousel'
import { Footer } from './components/organisms/Footer'
import { Header } from './components/organisms/Header'
import { ProductContainer } from './features/products/components/ProductContainer'
import { CategoryContainer } from './features/categories/components/CategoryContainer'
import { getProducts } from './features/products/services/products.service'
import { getCategories } from './features/categories/services/categories.service'
import type { ProductsResponse } from './features/products/types'
import type { CategoriesResponse } from './features/categories/types'

const pageSize = 10

function App() {
  const [page, setPage] = useState(1)
  const [response, setResponse] = useState<ProductsResponse | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  const [categoryPage, setCategoryPage] = useState(1)
  const [categoriesResponse, setCategoriesResponse] = useState<CategoriesResponse | null>(null)
  const [isLoadingCategories, setIsLoadingCategories] = useState(true)
  const [hasCategoriesError, setHasCategoriesError] = useState(false)

  useEffect(() => {
    let ignoreResult = false

    async function loadProducts() {
      try {
        const data = await getProducts(page, pageSize)
        if (!ignoreResult) {
          setResponse(data)
        }
      } catch {
        if (!ignoreResult) {
          setHasError(true)
        }
      } finally {
        if (!ignoreResult) {
          setIsLoading(false)
        }
      }
    }

    void loadProducts()
    return () => {
      ignoreResult = true
    }
  }, [page])

  useEffect(() => {
    let ignoreResult = false

    async function loadCategories() {
      try {
        const data = await getCategories(categoryPage, pageSize)
        if (!ignoreResult) {
          setCategoriesResponse(data)
        }
      } catch {
        if (!ignoreResult) {
          setHasCategoriesError(true)
        }
      } finally {
        if (!ignoreResult) {
          setIsLoadingCategories(false)
        }
      }
    }

    void loadCategories()
    return () => {
      ignoreResult = true
    }
  }, [categoryPage])

  function changePage(nextPage: number) {
    setIsLoading(true)
    setHasError(false)
    setPage(nextPage)
  }

  function changeCategoryPage(nextPage: number) {
    setIsLoadingCategories(true)
    setHasCategoriesError(false)
    setCategoryPage(nextPage)
  }

  const totalPages = response ? Math.ceil(response.count / response.limit) : 0
  const totalCategoryPages = categoriesResponse
    ? Math.ceil(categoriesResponse.count / categoriesResponse.limit)
    : 0

  const slides = response?.data.flatMap(({ id, name, imageUrl }) => (
    imageUrl?.trim() ? [{ id, title: name, imageUrl }] : []
  )) ?? []

  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-slate-900">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8">
        <section className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8">
          <h1 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">Productos</h1>

          {isLoading && <Spinner label="Cargando productos…" />}
          {!isLoading && hasError && (
            <p role="alert" className="text-red-700">No se pudieron cargar los productos.</p>
          )}
          {!isLoading && !hasError && response && (
            response.data.length > 0
              ? (
                <>
                  <Carousel slides={slides} onSelect={(id) => document.getElementById(`product-${id}`)?.focus()} />
                  <ProductContainer products={response.data} />
                </>
              )
              : <p role="status">No hay productos para mostrar.</p>
          )}

          <Pagination
            page={page}
            totalPages={totalPages}
            isLoading={isLoading}
            onPageChange={changePage}
          />
        </section>

        <section aria-labelledby="categories-heading" className="mt-12">
          <h2 id="categories-heading" className="mb-6 text-2xl font-bold tracking-tight sm:text-3xl">
            Categorías
          </h2>

          {isLoadingCategories && <Spinner label="Cargando categorías…" />}
          {!isLoadingCategories && hasCategoriesError && (
            <p role="alert" className="text-red-700">No se pudieron cargar las categorías.</p>
          )}
          {!isLoadingCategories && !hasCategoriesError && categoriesResponse && (
            categoriesResponse.data.length > 0
              ? <CategoryContainer categories={categoriesResponse.data} />
              : <p role="status">No hay categorías para mostrar.</p>
          )}

          <Pagination
            page={categoryPage}
            totalPages={totalCategoryPages}
            isLoading={isLoadingCategories}
            onPageChange={changeCategoryPage}
          />
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default App