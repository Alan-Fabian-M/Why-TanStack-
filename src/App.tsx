
import './app.css'
import { useRandom } from './hooks/useRandom';




function App() {

  const { randomQuery } = useRandom();

  return (
    <>
      {
        randomQuery.isLoading
          ? <h1>Cargando</h1>
          : <h1>Numero: {randomQuery.data}</h1>
      }
      {/* <RandomNumber /> */}
      <div>{JSON.stringify(randomQuery.error)}</div>
      <div>...</div>
      <button
        disabled={randomQuery.isLoading}
        onClick={() => randomQuery.refetch()}
      >Nuevo numero</button>
    </>
  )
}

export default App
