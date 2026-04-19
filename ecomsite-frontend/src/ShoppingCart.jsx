import React from 'react';

function ShoppingCart({ cartItems, onRemove }) {
    const totalPrice = cartItems.reduce((acc, item) => acc + item.price, 0);

    return (
        <div className="card shadow-sm border-0 p-3 bg-white">
            <h3 className="h5 border-bottom pb-2">Cart</h3>

            {cartItems.length === 0 ? (
                <div className="text-center py-4">
                    <p className="text-muted small">Your Shopping Cart is empty.</p>
                </div>
            ) : (
                <div className="cart-list">
                    {cartItems.map((item, index) => (
                        <div key={index} className="d-flex justify-content-between align-items-center mb-3 border-bottom pb-2">
                            <div className="d-flex align-items-center">
                                <img src={item.img} alt={item.name} style={{ width: '50px', height: '50px', objectFit: 'contain' }} className="me-2" />
                                <div>
                                    <p className="mb-0 fw-bold small text-truncate" style={{ maxWidth: '150px' }}>{item.name}</p>
                                    <p className="mb-0 text-danger small">${item.price}</p>
                                </div>
                            </div>

                            <button className="btn btn-sm btn-outline-secondary border-0" onClick={() => onRemove(item.id)}>
                                Remove
                            </button>
                        </div>
                    ))}

                    <div className="mt-3">
                        <div className="d-flex justify-content-between">
                            <span>Subtotal ({cartItems.length} items):</span>
                            <span className="fw-bold text-danger">${totalPrice.toFixed(2)}</span>
                        </div>
                        <button className="btn btn-warning w-100 rounded-pill mt-3 fw-bold">
                            Proceed to Checkout
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ShoppingCart;