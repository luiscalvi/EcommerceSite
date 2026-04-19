import React from 'react';
import { Link } from 'react-router-dom';

function Card({ product, onAdd }) {
    return (
        <div className="card h-100 shadow-sm border-1">
            <div className="text-center p-3" style={{ height: '200px' }}>
                <img
                    src={product.img}
                    className="h-100 w-auto"
                    alt={product.name}
                    style={{ objectFit: 'contain' }}/>
            </div>
            <div className="card-body d-flex flex-column">
                <h5 className="card-title fs-6 fw-bold text-truncate">{product.name}</h5>
                <p className="card-text text-danger fs-5 fw-bold">${product.price}</p>
                <p className="text-success small mb-3">In Stock</p>
                <div className="mt-auto d-grid gap-2">
                    <button className="btn btn-warning rounded-pill fw-bold" onClick={() => onAdd(product)}>
                        Add to Cart
                    </button>
                    <Link to={`/product/${product.id}`} className="btn btn-outline-secondary rounded-pill">
                        View Product
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Card;