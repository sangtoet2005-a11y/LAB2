import React from 'react';
import { Carousel } from 'react-bootstrap';
import banner1 from '../lab2_datas/banner1.jpg';
import banner2 from '../lab2_datas/banner2.jpg';
import banner3 from '../lab2_datas/banner3.jpg';

function Banner() {
  return (
    <Carousel>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src={banner1}
          alt="Slide 1"
          style={{ height: '300px', objectFit: 'fill' }}
        />
        <Carousel.Caption>
          <h5>DISCOVER YOUR MOVIE</h5>
          <p>Enjoy the latest movies and exciting cinema experiences.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src={banner2}
          alt="Slide 2"
          style={{ height: '300px', objectFit: 'fill' }}
        />
        <Carousel.Caption>
          <h5>SPECIAL MOVIE TICKET</h5>
          <p>Get special offers when booking your favorite movie tickets.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src={banner3}
          alt="Slide 3"
          style={{ height: '300px', objectFit: 'fill' }}
        />
        <Carousel.Caption>
          <h5>BOOK YOUR TICKETS NOW</h5>
          <p>Choose your favorite movie and book your tickets today.</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default Banner;