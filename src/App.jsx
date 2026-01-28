import { DateTime } from 'luxon'
import React from 'react'
import { useState, useEffect } from 'react'
import { FaMapMarkerAlt, FaCloudSunRain, FaCloudSun, FaEye, FaWind, FaTint, FaTachometerAlt, FaTemperatureHigh, FaCloudMoon, FaCalendarAlt, FaCloud, FaSun} from 'react-icons/fa'
import SearchBar from './components/SearchBar.jsx'
import Spinner from './components/Spinner.jsx'


const API_KEY = import.meta.env.VITE_OPENWEATHER_KEY
const API_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'
const API_OPTIONS = {
  units: 'metric',
  lang: 'en',
}

const App = () => {
    const [searchTerm, setSearchTerm] = useState('')
    const [loading, setLoading] = useState(false)
    const [weatherData, setWeatherData] = useState(null)
    
    const getWeatherData = async (city) => {
        if (!city) return; // do not fetch if city is empty
        setLoading(true); // start Spinner
        try {
            const url = `${API_BASE_URL}?q=${city}&appid=${API_KEY}&units=${API_OPTIONS.units}&lang=${API_OPTIONS.lang}`;
            const response = await fetch(url);
            if (!response.ok) throw new Error('Failed to fetch weather data');
            const data = await response.json();
            setWeatherData(data);
        } catch (error) {
            console.error('Error fetching data', error);
        } finally {
            setLoading(false); // stop Spinner
        }
    }
    
    // Initial load
    useEffect(() => {
        getWeatherData('london');
    }, [])
    
    const getLocalTimeObject = (offsetInSeconds) => {
            // Luxon uses hours for offset, so we divide by 3600
        const offsetHours = offsetInSeconds / 3600;
        const zone = `UTC${offsetHours >= 0 ? '+' : ''}${offsetHours}`;
        return DateTime.now().setZone(zone);
        }
    
    return (
              <div className='container mx-auto p-4 space-y-6 justify-center'>
        <h1 className='font-serif text-3xl text-center text-white'>Weather App</h1>
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} getWeatherData={getWeatherData} />
        
              {loading ? (
              <Spinner loading={loading} />
              ) : weatherData ? (
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-3'>
                        {(() => {
                            // 1. Calculate the offset in minutes (OpenWeather gives seconds)
                            const offsetInMinutes = weatherData.timezone / 60;
                            // 2. Create the 'local' time for the city
                            // We start with UTC and add the offset minutes
                            const local = DateTime.now().setZone("UTC").plus({ minutes: offsetInMinutes });
                            // 3. Create sunrise/sunset by converting the seconds to a UTC DateTime, 
                            // then adding the same offset minutes
                            const sunrise = DateTime.fromSeconds(weatherData.sys.sunrise, { zone: 'utc' })
                               .plus({ minutes: offsetInMinutes });
                            const sunset = DateTime.fromSeconds(weatherData.sys.sunset, { zone: 'utc' })
                               .plus({ minutes: offsetInMinutes });
                       
                            return (
                                <>
                                    <div className='px-4 py-2 rounded-md shadow-md bg-gray-400/20'>
                                        <div className='flex flex-row items-center justify-between'>
                                            <div className='flex flex-row items-center'>
                                                <FaMapMarkerAlt className='text-gray-400' />
                                                <div className='ml-4'>
                                                    <p className='text-white font-serif'>{weatherData.name}</p>
                                                    <p className='text-white'>{weatherData.sys.country}</p>
                                                </div>
                                            </div>
                                            <div className='flex flex-col items-center space-y-2'>
                                                <p className='text-white font-serif'>{local.toFormat('cccc, MMM dd')}</p>
                                                <p className='text-white font-serif'>{local.toFormat('hh:mm a')}</p>
                                            </div>
                                        </div>
                                        <div className='flex flex-row items-center justify-between mt-10'>
                                            <div className='flex flex-col space-y-2'>
                                                <p className='text-white'><span className='text-4xl'>{weatherData.main.temp.toFixed()}&deg;</span>C</p>
                                                <p className='text-white'>{weatherData.weather[0].main}</p>
                                            </div>
                                            <FaCloudSunRain className='text-white text-6xl' />
                                        </div>
                                        <div className='grid grid-cols-3 gap-3 my-10'>
                                            <div className='px-4 py-2 rounded-md shadow-md bg-gray-400/20'>
                                                <div className='flex flex-row items-start space-x-2'>
                                                    <FaEye />
                                                    <div className='flex flex-col space-y-2'>
                                                        <h1 className='text-white font-serif'>Visibility</h1>
                                                        <p className='text-white font-serif'>10.0 km</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className='px-4 py-2 rounded-md shadow-md bg-gray-400/20'>
                                                <div className='flex flex-row items-start space-x-2'>
                                                    <FaWind className='text-green-600' />
                                                    <div className='flex flex-col space-y-2'>
                                                        <h1 className='text-white font-serif'>Wind Speed</h1>
                                                        <p className='text-white font-serif'>{weatherData.wind.speed.toFixed()}</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className='px-4 py-2 rounded-md shadow-md bg-gray-400/20'>
                                                <div className='flex flex-row items-start space-x-2'>
                                                    <FaTint className='text-green-500' />
                                                    <div className='flex flex-col space-y-2'>
                                                        <h1 className='text-white font-serif'>Humidity</h1>
                                                        <p className='text-white font-serif'>{weatherData.main.humidity}</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className='px-4 py-2 rounded-md shadow-md bg-gray-400/20'>
                                                <div className='flex flex-row items-start space-x-2'>
                                                    <FaTachometerAlt className='text-gray-400' />
                                                    <div className='flex flex-col space-y-2'>
                                                        <h1 className='text-white font-serif'>Pressure</h1>
                                                        <p className='text-white font-serif'>{weatherData.main.pressure}hPa</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className='px-4 py-2 rounded-md shadow-md bg-gray-400/20'>
                                                <div className='flex flex-row items-start space-x-2'>
                                                    <FaTemperatureHigh className='text-amber-600' />
                                                    <div className='flex flex-col space-y-2'>
                                                        <h1 className='text-white font-serif'>Feels Like</h1>
                                                        <p className='text-white font-serif'>{weatherData.main.temp.toFixed()}&deg;c</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className='grid grid-cols-2 gap-3 my-10'>
                                            <div className='px-4 py-2 rounded-md shadow-md bg-amber-600/20'>
                                                <div className='flex flex-row items-start space-x-2'>
                                                    <FaCloudSun className='text-amber-600' />
                                                    <div className='flex flex-col space-y-2'>
                                                        <h1 className='text-white font-serif'>Sunrise</h1>
                                                        <p className='text-white font-serif'>{sunrise.toFormat('hh:mm a')}</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className='px-4 py-2 rounded-md shadow-md bg-gray-400/20'>
                                                <div className='flex flex-row items-start space-x-2'>
                                                    <FaCloudMoon className='text-gray-800' />
                                                    <div className='flex flex-col space-y-2'>
                                                        <h1 className='text-white font-serif'>Sunset</h1>
                                                        <p className='text-white font-serif'>{sunset.toFormat('hh:mm a')}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className='px-4 py-2 rounded-md shadow-md bg-gray-400/20'>
                                        <div className='p-6'>
                                            <div className='flex flex-row items-center'>
                                                <FaCalendarAlt className='text-white' />
                                                <p className='text-white font-serif ml-3'>5 Day Forecast</p>
                                            </div>
                                            <div className='flex flex-col my-4 space-y-2'>
                                                <div className='px-4 py-2 rounded-md shadow-md bg-gray-400/20'>
                                                    <div className='flex flex-row items-center justify-between space-x-2'>
                                                        <FaSun className='text-white' />
                                                        <div className='flex flex-col space-y-2'>
                                                            <h1 className='text-white font-serif'>Today</h1>
                                                            <p className='text-white font-serif'>Clouds</p>
                                                        </div>
                                                        <div className='flex flex-row items-center justify-center'>
                                                            <p className='text-white'>0%</p>
                                                        </div>
                                                        <div className='flex flex-col'>
                                                            <p className='text-white font-serif'>17&deg;</p>
                                                            <p className='text-white font-serif'>17&deg;</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='px-4 py-2 rounded-md shadow-md bg-gray-400/20'>
                                                    <div className='flex flex-row items-center justify-between space-x-2'>
                                                        <FaCloud className='text-white' />
                                                        <div className='flex flex-col space-y-2'>
                                                            <h1 className='text-white font-serif'>Thu, Aug 28</h1>
                                                            <p className='text-white font-serif'>Clouds</p>
                                                        </div>
                                                        <div className='flex flex-row items-center justify-center'>
                                                            <p className='text-white'>0%</p>
                                                        </div>
                                                        <div className='flex flex-col'>
                                                            <p className='text-white font-serif'>25&deg;</p>
                                                            <p className='text-white font-serif'>25&deg;</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='px-4 py-2 rounded-md shadow-md bg-gray-400/20'>
                                                    <div className='flex flex-row items-center justify-between space-x-2'>
                                                        <FaCloud className='text-white' />
                                                        <div className='flex flex-col space-y-2'>
                                                            <h1 className='text-white font-serif'>Fri, Aug 29</h1>
                                                            <p className='text-white font-serif'>Clouds</p>
                                                        </div>
                                                        <div className='flex flex-row items-center justify-center'>
                                                            <p className='text-white'>0%</p>
                                                        </div>
                                                        <div className='flex flex-col'>
                                                            <p className='text-white font-serif'>24&deg;</p>
                                                            <p className='text-white font-serif'>24&deg;</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='px-4 py-2 rounded-md shadow-md bg-gray-400/20'>
                                                    <div className='flex flex-row items-center justify-between space-x-2'>
                                                        <FaCloud className='text-white' />
                                                        <div className='flex flex-col space-y-2'>
                                                            <h1 className='text-white font-serif'>Sat, Aug 30</h1>
                                                            <p className='text-white font-serif'>Clouds</p>
                                                        </div>
                                                        <div className='flex flex-row items-center justify-center'>
                                                            <p className='text-white'>0%</p>
                                                        </div>
                                                        <div className='flex flex-col'>
                                                            <p className='text-white font-serif'>24&deg;</p>
                                                            <p className='text-white font-serif'>24&deg;</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='px-4 py-2 rounded-md shadow-md bg-gray-400/20'>
                                                    <div className='flex flex-row items-center justify-between space-x-2'>
                                                        <FaSun className='text-white' />
                                                        <div className='flex flex-col space-y-2'>
                                                            <h1 className='text-white font-serif'>Sun, Aug 31</h1>
                                                            <p className='text-white font-serif'>Clouds</p>
                                                        </div>
                                                        <div className='flex flex-row items-center justify-center'>
                                                            <p className='text-white'>0%</p>
                                                        </div>
                                                        <div className='flex flex-col'>
                                                            <p className='text-white font-serif'>17&deg;</p>
                                                            <p className='text-white font-serif'>17&deg;</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                        
                                </>
                            )
                        })()}
                         </div>
             ) : (<p className='text-center text-white'>Search for a city to see the weather!</p>)}
      </div>
  )
}

export default App