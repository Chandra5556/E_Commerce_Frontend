const API = 'http://127.0.0.1:5000';

export const registerUser = async (data) => {
    const res = await fetch(`${API}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    return res.json();
};

export const loginUser = async (data) => {
    const res = await fetch(`${API}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    return res.json();
};

export const getProducts = async () => {
    const res = await fetch(`${API}/products/`);
    return res.json();
};

export const addToCart = async (data, token) => {
    const res = await fetch(`${API}/cart/add`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
    });
    return res.json();
};

export const getCart = async (token) => {
    const res = await fetch(`${API}/cart/`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.json();
};

export const placeOrder = async (token) => {
    const res = await fetch(`${API}/orders/place`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.json();
};

export const getOrders = async (token) => {
    const res = await fetch(`${API}/orders/`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    return res.json();
};