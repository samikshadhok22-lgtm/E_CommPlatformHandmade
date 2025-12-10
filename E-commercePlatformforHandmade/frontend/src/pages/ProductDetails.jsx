import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function ProductDetails(){
    
    const { id } = useParams();
    const [product, setProduct] = useState(null);

    useEffect(()=>{
        fetch(`http://localhost:5000/api/products/${id}`)
        .then(res => res.json())
        .then(data => setProduct(data));
    }, []);

    if(!product) return "Loading...";

    return(
        <div>
            <h2>{product.name}</h2>
            <img src={`http://localhost:5000/${product.image}`} width="200" />
            <p>{product.description}</p>
            <p>₹{product.price}</p>
        </div>
    );
}
