import { useState, useEffect}from "react";

export default function AnnouncementBoard() {
    const[products, setProducts]= useState<{id:Number;name:String} []>([]);
    const[query, setQuery]=useState("");
    const[loading, setLoading ]=useState("");
    const[announcement, setAnnouncements]=useState("")
    
    async function loadannouncements() {
            const response=await fetch(`http://10.100.104.116:3210/api/products?search=${encodeURIComponent(query)}`);
    if(!response.ok){
        throw new Error(`Announcements request failed with status ${response.status}`);
        }
        const data=await response.json();
        console.log(data);
        setProducts(data);
        
        return data;
    }
    loadannouncements();

    return(
        <div>
            <input value={query} onChange={(e)=> setQuery(e.target.value)}/>
            <button onClick={loadannouncements}>Search</button>
         
            {products.map((product)=>(
                <p key={product.id}>{product.name}</p>
            ))}
        </div>
    )

}

    
        

            