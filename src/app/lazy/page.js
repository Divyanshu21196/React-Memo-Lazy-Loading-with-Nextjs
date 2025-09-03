'use client'
import { useState, lazy, Suspense } from 'react'

const Heavy = lazy(() => import('../../components/Heavy'))

function Loading() { return <div>Loading...</div> }

export default function LazyPage() {
  const [show, setShow] = useState(false)
  return (
    <div>
      <h2>Lazy Loading Demo</h2>
      <button onClick={() => setShow(s => !s)}>
        {show ? 'Hide' : 'Load'} Heavy Component
      </button>
      {show && (
        <Suspense fallback={<Loading />}>
          <Heavy />
        </Suspense>
      )}
    </div>
  )
}
