import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';

function MovieCard({ movie, onBuyTicket }) {
  const isOutOfStock = movie.availableTickets === 0;

  return (
    <Card className="mb-3 border">
      <Card.Img
        variant="top"
        src={movie.image}
        alt={movie.name}
        style={{ height: '180px', objectFit: 'fill' }}
      />
      <Card.Body>
        <p className="mb-1"><b>{movie.name}</b></p>
        <p className="mb-1">Genre: {movie.genre}</p>
        <p className="mb-1">Price: {movie.price}</p>
        <p className="mb-1">Available: {movie.availableTickets}</p>
        <p className="mb-2">
          Status:{' '}
          {isOutOfStock ? (
            <Badge bg="danger">OUT OF STOCK</Badge>
          ) : (
            <span>AVAILABLE</span>
          )}
        </p>
        <Button
          variant="outline-dark"
          size="sm"
          disabled={isOutOfStock}
          onClick={() => onBuyTicket(movie)}
        >
          Buy Ticket
        </Button>
      </Card.Body>
    </Card>
  );
}

export default MovieCard;