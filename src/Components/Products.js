import React from "react";
import { Link } from "react-router-dom";

const Products = ({Products, showButton }) => {
  const { title, description, images, id } = Products;
  return (
    <>
      <div className="card mt-2">
        <img src={images?.[0]} className="card-img-top" alt="..." />
        <div className="card-body">
          <h5 className="card-title">{title}</h5>
          <p className="card-text">{description}</p>
          {showButton && (<Link className="btn btn-primary" to={`/products/${id}`}> Add to Cart </Link>)}
        </div>
      </div>
    </>
  );
};

export default Products;
