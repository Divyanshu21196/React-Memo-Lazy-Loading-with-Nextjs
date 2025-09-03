'use client'
import React, { useState } from 'react'


function Child({ count }) {
  console.log('Child render')
  return <div>Count: {count}</div>
}

const MemoChild = React.memo(Child)

export default function MemoPage() {
  const [count, setCount] = useState(0)
  return (
    <div>
      <button onClick={() => setCount(c => c + 1)}>(Increment)</button>
      <Child count={count} />           {/* Always re-renders */}
      <MemoChild count={count} />      {/* Re-renders only when count changes */}
    </div>
  )
}
