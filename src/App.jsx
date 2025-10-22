import { Suspense} from 'react'
import './App.css'
import Bottles from './assets/components/bottles/bottles'

function App() {

  const bottlesPromise = fetch('./public/bottles.json')
  .then(res=>res.json())

  return (
    <>
        <h1 className='text-center text-cyan-950'>Awesome bottles</h1>
          <Suspense fallback={<h1>Loading...</h1>}>
               <Bottles bottlesPromise={bottlesPromise}></Bottles>
          </Suspense>
    </>
  )
}

export default App