
import { Suspense } from 'react'
import './App.css'
import Countries from './components/Countries/Countries'



const CountriesPromise = fetch('https://openapi.programming-hero.com/api/all')
  .then(res => res.json())//promise receive

function App() {


  return (
    <>

      <Suspense fallback={<p>Nadir vai loading...</p>}>
        <Countries CountriesPromise={CountriesPromise}></Countries>

      </Suspense>

    </>
  )
}

export default App
