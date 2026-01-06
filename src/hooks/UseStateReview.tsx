import { useState } from 'react'

	// Purpose: Store and update local state in functional components.
	// When to use:
	// Any time you need a component to “remember” a value between renders.
	// Example: toggling a menu, input values, counters.
const UseStateReview = () => {
  const [counter, setCounter] = useState(0)
  const increse = () => {
    setCounter(counter + 1);
  }
  return (
    <div className='min-h-screen min-w-screen bg-gray-100 flex items-center justify-center p-6'>
      <div>
        <h3 className='text-3xl text-black'>Counter {counter}</h3>
        <div className='flex items-center pt-2 justify-center'>
          <button onClick={increse}>+</button>
        </div>
      </div>
    </div>

  )
}

export default UseStateReview