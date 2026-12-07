import React, { useState } from 'react';
import moviesData from './lab2_datas/movies';
import Header from './components/Header';
import Banner from './components/Banner';
import MovieList from './components/MovieList';
import MyTickets from './components/MyTickets';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [movies, setMovies] = useState(moviesData);
  const [purchasedTickets, setPurchasedTickets] = useState([]);

  const handleBuyTicket = (selectedMovie) => {
    if (selectedMovie.availableTickets <= 0) return;

    const updatedMovies = movies.map((movie) => {
      if (movie.id === selectedMovie.id) {
        return {
          ...movie,
          availableTickets: movie.availableTickets - 1,
          soldTickets: movie.soldTickets + 1
        };
      }
      return movie;
    });
    setMovies(updatedMovies);

    const exist = purchasedTickets.find((item) => item.id === selectedMovie.id);
    if (exist) {
      const updatedTickets = purchasedTickets.map((item) =>
        item.id === selectedMovie.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      setPurchasedTickets(updatedTickets);
    } else {
      setPurchasedTickets([
        ...purchasedTickets,
        {
          id: selectedMovie.id,
          name: selectedMovie.name,
          price: selectedMovie.price,
          quantity: 1
        }
      ]);
    }
  };

  const totalTickets = purchasedTickets.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div>
      <Header totalTickets={totalTickets} />
      <Banner />
      <MovieList movies={movies} onBuyTicket={handleBuyTicket} />
      <MyTickets purchasedTickets={purchasedTickets} />
      <Footer />
    </div>
  );
}

export default App;