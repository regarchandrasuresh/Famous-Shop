

 import React,{useState} from "react";
export default function Product(){
    const [customer,setCustomer] = useState({
        name:"Gulaab Jamun",
        price:360,
         inStock: false,
    })
    const Add=()=>{
        setCustomer({...customer,price:customer.price + 18})
    }
    const Dec=()=>{
        setCustomer({...customer,price:customer.price - 18})
    }
      const toggleStock = () => setCustomer({ ...customer, inStock: !customer.inStock });


    return(
        <div>
    <h1>RAWAT MISTHAAN BHANDAAR</h1>
    <h2>{customer.name}</h2>
    <h3>{customer.price}</h3>
    <p>{customer.inStock ? "Avalible":"Out of Stock"}</p>
    <button onClick={Add}>Increase Price</button>
     <button onClick={Dec}>Decrease Price</button>
     <br></br>
     <hr></hr>
      <button onClick={toggleStock}>Toggle Stock</button>

   
        </div>
    )
}
