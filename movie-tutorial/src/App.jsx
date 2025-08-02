
import './App.css'
import MovieCard from './Components/MovieCard'
import Image from './assets/faultinourstars.jpg'

function App() {
  

  return (
    <>
      <MovieCard movie={{url: Image, title: "The Fault in Our Stars", release_date: "2014"}}/>
    </>
  )
}

export default App
