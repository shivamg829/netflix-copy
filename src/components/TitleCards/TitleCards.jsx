import React, { useEffect, useRef, useCallback, useState } from 'react'
import { Link } from 'react-router-dom'; 
import './TitleCards.css'

const TitleCards = ({title, category}) => {
  const [apiData, setApiData] = useState([]);
  const cardsRef = useRef()
  
  // tmdb Api
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4MGIxMmM4NjdhNGVmYzE1OTYwMTUwM2Q3NjQ3Y2ZhMiIsIm5iZiI6MTc1ODU1NTAyMy4wNTcsInN1YiI6IjY4ZDE2YjhmOTI4ODBjNjU3MWFjODUzOCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.HLY6NbAm_wyRsSxEzNXGdo3CPdBTnv_INCA8tuSZBoU'
    }
  };

  const handleWheel = useCallback((event) => {
    event.preventDefault();
    if (cardsRef.current) {
      cardsRef.current.scrollLeft += event.deltaY;
    }
  }, []);

  useEffect(() => {
    // tmdb Api 
    fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
      .then(res => res.json())
      .then(data => setApiData(data.results || [])) 
      .catch(err => console.error(err));
  }, [category]); 

  useEffect(() => {
    const cardsElement = cardsRef.current;
    if (cardsElement) {
      cardsElement.addEventListener('wheel', handleWheel, { passive: false });
      return () => {
        cardsElement.removeEventListener('wheel', handleWheel);
      };
    }
  }, [handleWheel]);

  return (
    <div className='title-cards'>
      <h2>{title ? title : "Popular on Netflix"}</h2>
      <div className='card-list' ref={cardsRef}>
        {apiData.map((card, index) => {
          return (
            <Link 
              to={`/player/${card.id}`} // Added proper 'to' prop
              className='card' 
              key={card.id || index}
            >
              <img 
                src={`https://image.tmdb.org/t/p/w500/${card.backdrop_path}`} 
                alt={card.original_title} // Added alt attribute for accessibility
              />
              <p>{card.original_title}</p>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export default TitleCards