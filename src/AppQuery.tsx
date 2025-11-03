import { useQuery } from '@tanstack/react-query';
import './app.css'


const getCryptoNumber = async (): Promise<number> => {
  const resp = await fetch('https://www.random.org/integers/?num=1&min=1&max=500&col=1&base=10&format=plain&rnd=new')
    .then(resp => resp.json());

  return Number(resp)
}

function App() {

  const { isLoading, data: number, error, refetch } = useQuery({
    queryKey: ['randomNumber'],
    queryFn: getCryptoNumber,
    // refetchOnWindowFocus: false,
  })

  return (
    <>
      {
        isLoading
          ? <h1>Cargando</h1>
          : <h1>Numero: {number}</h1>
      }
      {/* <RandomNumber /> */}
      <div>{JSON.stringify(error)}</div>
      <div>...</div>
      <button
        disabled={isLoading}
        onClick={() => refetch()}
      >Nuevo numero</button>
    </>
  )
}

export default App

