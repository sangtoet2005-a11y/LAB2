import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import MovieCard from './MovieCard';

function MovieList({ movies, onBuyTicket }) {
  return (
    <Container id="movies" className="mt-3">
      <p><b>NOW SHOWING</b></p>
      <Row>
        {movies.map((movie) => (
          <Col md={4} sm={6} xs={12} key={movie.id}>
            <MovieCard movie={movie} onBuyTicket={onBuyTicket} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default MovieList;