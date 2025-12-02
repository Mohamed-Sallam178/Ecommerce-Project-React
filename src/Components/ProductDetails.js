    import { useEffect, useState } from "react";
    import { useParams } from "react-router-dom";
    import Products from "./Products";


    function ProductDetails(){
        const api_Url = "https://dummyjson.com/products";
        const [product, setproduct] = useState({});
        const params = useParams();
        console.log(params);
        useEffect(()=>{
            fetch(`${api_Url}/${params.productId}`)
            .then((res) => res.json())
            .then((product) => setproduct(product))
        }, [])
        
        return(
            <Products Products={product} showButton={false} />
        )   
    }

    export default ProductDetails;