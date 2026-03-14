import React, { useState } from 'react';
import './Country.css'

const Country = ({ country, handleVisitedCountries, handleVisitedFlags }) => {

    const [visited, setVisited] = useState(false);

    // console.log(country.area.area);
    // console.log(handleVisitedCountries);


    const handleVisited = () => {
        //1-->Basic System
        // if (visited) {
        //     setVisited(false)
        // } else {
        //     setVisited(true)
        // }

        //-->Second System
        // setVisited(visited ? false : true)

        //-->Third System
        setVisited(!visited)

        // console.log('Button Clicked')
        handleVisitedCountries(country)

    }

    return (
        <div className={`country ${visited && `country-visited `}`}>
            <img src={country?.flags?.flags?.png} alt={country.flags.flags.alt} />
            <h3>Name: {country.name.common}</h3>
            <p>Capital: {country.capital.capital}</p>
            <p> Population: {country.population.population}</p>
            <p>Area: {country.area.area} {country.area.area > 300000 ? "BigCountry" : "Small Country"}</p>

            <div className='countryBtn'>
                <button onClick={handleVisited}>{visited ? 'Visited' : 'Not Visited'}</button>
                <button onClick={() => { handleVisitedFlags(country?.flags?.flags?.png) }}>Add visited Flag</button>
            </div>
        </div>
    );
};

export default Country;

/**
 * 1.inline css (style objects)
 * 
 * */ 