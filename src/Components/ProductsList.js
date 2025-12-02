  import { useEffect, useState } from "react";

  import Products from "./Products";
  function ProductsList() {
    const api_url = "https://dummyjson.com/products";
    const [products, setproduct] = useState([]);
    const [categories, setcategories] = useState([]);
    const [Loading, setloading] = useState(false);

    const getProducts = () =>{
      setloading(true);
        fetch(api_url)
        .then((res) => res.json())
        .then((data) => {
          setproduct(data.products);
          setloading(false);
        });
    }
    const getCategories = () =>{
        fetch(`${api_url}/categories`)
        .then((res) => res.json())
        .then((data) => setcategories(data));
    }

    const getProductInCategory = (catName)=>{
      console.log(catName);
      fetch(`${api_url}/category/${catName}`)
      .then((res) => res.json())
      .then((data) => setproduct(data.products));
    }
    useEffect(() => {
      getProducts();
      getCategories();
    }, []);
    return (
      <>
      <h2 className="text-center pt-3"> Our Products </h2> 
      <div className="card-list container" >
        <div className="cat-menu">
          {categories.map((cat,indx)=>{
            return(
              <button className="btn btn-info" key={indx} onClick={()=>{
                getProductInCategory(cat.slug)
              }}>{cat.name}</button>
            )
          })}
        </div>
        
        <div className="row">
          {Loading && <p>Loading</p>}
          {!Loading && products?.map((product,indx)=>{
            return(
              
              <div className="col-3" key={product.id}>
                <Products Products={product} showButton={true}/>
              </div>
            )
          })}
        </div>
      </div>
      </>
    );
  }



  export default ProductsList;