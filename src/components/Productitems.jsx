import React from 'react'
import ProductDetails from './ProductDetails'

const Productitems = ({products}) => {

    // console.log(products);
    
    return (
    <div>
        <h3>Products List:</h3>
        {products.map((item,index)=>(
                <div key={index} style={{backgroundColor:"grey",padding:"10px",display:"flex",flexWrap:"wrap",flexDirection:"column",marginBottom:"10px",borderRadius:"10px",border:"2px solid black",boxShadow:"5px 5px 5px grey"}}>
                    <h3><span style={{color:"white"}}>Mobile name: </span>{item.name}</h3>
                    <h3><span style={{color:"white"}}>Price: </span>{item.price}</h3>
                    <p><span style={{color:"white"}}>Comment: </span>{item.description}</p>
                </div>
        ))}
        <ProductDetails deepproducts={products}/>
    </div>
  )
}

export default Productitems
