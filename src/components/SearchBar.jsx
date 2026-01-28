import React from 'react'
import { FaMapMarkerAlt } from 'react-icons/fa'

const SearchBar = ({ searchTerm, setSearchTerm, getWeatherData}) => {

    const handleSubmit = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            getWeatherData(searchTerm); 
        }
    }
    
  return (
    <div className='container mx-auto p-4 space-y-6'>
      <form onSubmit={handleSubmit} className='flex flex-row justify-center space-x-2'>
        <div className='flex flex-row items-center justify-center space-x-4 px-4 py-2 rounded-md shadow-md bg-gray-400/20 max-w-md w-full'>
          <input
            type="text"
            placeholder='Search for a city...'
            className='bg-transparent text-white border-none px-4 py-2 focus:outline-none w-full'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <FaMapMarkerAlt className='text-white' />
        </div>
        <button 
          type="submit" 
          className='px-4 py-2 text-center text-white bg-amber-700 rounded-md shadow-md hover:bg-amber-800 transition-colors'
        >
          Search
        </button>
      </form>
    </div>
  )
}

export default SearchBar