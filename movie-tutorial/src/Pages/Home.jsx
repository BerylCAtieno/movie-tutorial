
import TFIOSPoster from '../assets/faultinourstars.jpg'
import InceptionPoster from '../assets/inception.jpg'
import InterstellarPoster from '../assets/interstellar.jpg'
import ParasitePoster from '../assets/parasite.jpg'
import GrandBudapestPoster from '../assets/grandBudapest.jpg'
import WhiplashPoster from '../assets/whiplash.jpg'
import MovieCard from '../Components/MovieCard'
import { useState } from 'react'

function Home() {

    const [searchQuery, setSearchQuery] = useState("")

    const movies = [
        { id: 1, title: "The fault in our stars", release_date: 2014, url: TFIOSPoster},
        { id: 2, title: "Inception", release_date: 2010, url: InceptionPoster },
        { id: 3, title: "Interstellar", release_date: 2014, url: InterstellarPoster },
        { id: 4, title: "Parasite", release_date: 2019, url: ParasitePoster},
        { id: 5, title: "The Grand Budapest Hotel", release_date: 2014, url: GrandBudapestPoster},
        { id: 6, title: "Whiplash", release_date: 2014, url: WhiplashPoster }
    ]

    function handleSearch(e){
        e.preventDefault()
        alert(searchQuery)
    }


    return (
        <div className="home">

            <form onSubmit={handleSearch} className="search-form">
                <input type="text" 
                placeholder="Search for movies..." 
                className='search-input'
                value={searchQuery} 
                onChange={(e) => setSearchQuery(e.target.value)}/>

                <button type='submit' className='search-btn'>Search</button>
            </form>

            <div className='movies-grid'>
                {movies.map(movie => movie.title.toLowerCase().startsWith(searchQuery) && <MovieCard movie={movie} key={movie.id}/>)}
            </div>
        </div>
    )
}

export default Home