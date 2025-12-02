import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function CategoryList(){
    const [catList , setCatList] = useState([])
    const params = useParams();
    const api_Url = "https://dummyjson.com/products";
    useEffect(()=>{
        fetch(`${api_Url}/category-list`)
        .then((res)=> res.json())
        .then((data) => setCatList(data));
    },[])

    return(
        <ul>
            {catList.map((cat)=>(
                <li>{cat}</li>
            ))}
        </ul>
    )

}









export default CategoryList;