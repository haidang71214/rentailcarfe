"use client";

import React from "react";
import { Carousel } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

import image0 from "../../../images/image.png";
import image1 from "../../../images/image1.png";
import image2 from "../../../images/image2.png";
import image3 from "../../../images/image3.png";

export default function HomeIndex() {
  const images = [image0, image1, image2, image3];

  return (
    <div className="">
      <Carousel>
        {images.map((img, idx) => (
          <Carousel.Item key={idx}>
            <img
            style={{height:"85vh",objectFit:'cover',alignItems:'center',top:'30px'}} 
              className="d-block w-100"
              src={img.src}
              alt={`Slide ${idx + 1}`}
            />
          </Carousel.Item>
        ))}
      </Carousel>
      
    </div>
  );
}
