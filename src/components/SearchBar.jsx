import { useState } from "react";
import { Search } from 'lucide-react'

function SearchBar( { onSearch } ){

    const [city, setCity] = useState('')

    const handleSubmit = (event) => {

        event.preventDefault()

        if(city.trim()){
            onSearch(city.trim())
            setCity('')
        }
    }

    return(
        <form className="search-bar" onSubmit={handleSubmit}>
            <input
               type="text"
               placeholder=" Search for a city " 
               value={city}
               onChange={(event) => setCity(event.target.value)}
               aria-label="City name" />

            <button type="submit">
                <Search size={20} />
                Search
            </button>
        </form>
    )
}

export default SearchBar