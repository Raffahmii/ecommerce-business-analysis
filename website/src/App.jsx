import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Loader from './components/Loader'

const Home          = lazy(() => import('./pages/Home'))
const SqlExplorer   = lazy(() => import('./pages/SqlExplorer'))
const ExcelExplorer = lazy(() => import('./pages/ExcelExplorer'))
const Notebooks     = lazy(() => import('./pages/Notebooks'))
const DataSet       = lazy(() => import('./pages/DataSet'))
const NotFound      = lazy(() => import('./pages/NotFound'))

function Loading() {
  return (
    <div className="min-h-[60vh] grid place-items-center text-muted text-sm">
      Memuat…
    </div>
  )
}

export default function App() {
  return (
    <Loader>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="sql" element={<SqlExplorer />} />
            <Route path="excel" element={<ExcelExplorer />} />
            <Route path="notebooks" element={<Notebooks />} />
            <Route path="data" element={<DataSet />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </Loader>
  )
}