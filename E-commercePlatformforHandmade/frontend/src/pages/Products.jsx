import { useEffect, useState } from "react";

export default function Products(){

    const [products, setProducts] = useState([]);

    useEffect(()=>{
        fetch("http://localhost:5000/api/products")
        .then(res => res.json())
        .then(data => setProducts(data));
    }, []);

    return(
        <div>
            <h2>All Products</h2>

            {
                products.map(p => (
                    <div key={p._id}>
                        <img src={`http://localhost:5000/${p.image}`} width="150" />
                        <p>{p.name}</p>
                        <p>₹{p.price}</p>
                    </div>
                ))
            }
        </div>
    );
}
