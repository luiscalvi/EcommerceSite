import React from 'react';
import { useParams, Link } from 'react-router-dom';

function ProductDetail({ products, onAdd }) {
    const { id } = useParams();
    const product = products.find(p => p.id === id);

    if (!product) return <p className="text-center mt-5">Product not found.</p>;

    return (
        <div className="row justify-content-center mt-5">
            <div className="col-md-6">
                <div className="card shadow border-0 p-4">
                    <div className="text-center mb-4">
                        <img
                            src={product.img}
                            alt={product.name}
                            style={{ maxHeight: '300px', objectFit: 'contain' }}
                            className="img-fluid"
                        />
                    </div>
                    <h2 className="fw-bold">{product.name}</h2>
                    <p className="text-danger fs-4 fw-bold">${product.price}</p>
                    <p className="text-success">✔ In Stock</p>
                    <div className="d-grid gap-2 mt-3">
                        <button className="btn btn-warning rounded-pill fw-bold" onClick={() => onAdd(product)}>
                            Add to Cart
                        </button>
                        <Link to="/" className="btn btn-outline-secondary rounded-pill">
                            ← Back to Home
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductDetail;