import React from 'react';
import { Container, Table } from 'react-bootstrap';
import { FaTicketAlt } from 'react-icons/fa';

function MyTickets({ purchasedTickets }) {
  return (
    <Container id="my-tickets" className="mt-3 mb-4">
      <p>
        <FaTicketAlt /> <b>My Tickets</b>
      </p>
      {purchasedTickets.length === 0 ? (
        <p>No tickets purchased yet.</p>
      ) : (
        <Table bordered size="sm">
          <thead>
            <tr>
              <th>Movie Name</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Total Price</th>
            </tr>
          </thead>
          <tbody>
            {purchasedTickets.map((ticket) => (
              <tr key={ticket.id}>
                <td>{ticket.name}</td>
                <td>{ticket.quantity}</td>
                <td>{ticket.price}</td>
                <td>{ticket.quantity * ticket.price}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
}

export default MyTickets;