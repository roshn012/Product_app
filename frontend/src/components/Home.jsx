import React from 'react'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useEffect } from 'react';
import { useState } from 'react';
import axios from 'axios'

const Home = () => {
    // const products=[{
    //     title:"Pears",
    //     description:"advanced technology used by human being",
    //     status:"Inactive",
    //     imageurl:"https://www.vrindasupermart.in/wp-content/uploads/2020/06/Pears-soap.jpg"},

    //     {title:"Lifebuoy",
    //     description:"advanced technology used by human being",
    //     status:"Inactive",
    //     imageurl:"https://m.media-amazon.com/images/I/51v+ef+oWlL._UF1000,1000_QL80_.jpg"},

    //     {title:"Lux",
    //     description:"advanced technology used by human being",
    //     status:"active",

    // ]
    const [products,setProducts]=useState([]);
    useEffect(()=>{
        axios.get('http://localhost:5000/product/',products)
        .then((res)=>{
            setProducts(res.data)

        })
        .catch((err)=>{
            console.error(err);
            alert("Invalid credentials or server error");
        })
    },[])
  return (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      {products.map((product, index) => (
        <Card key={index} sx={{ maxWidth: 345,marginTop:5 }}>
          <CardMedia
            component="img"
            height="140"
            image={product.imageURL}
            title={product.title}
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {product.title}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {product.description}
            </Typography>
            <Typography variant="subtitle2" sx={{ mt: 1 }}>
              Status: {product.status}
            </Typography>
          </CardContent>
          <CardActions>
            <Button size="small">Update</Button>
            <Button size="small">Delete</Button>
          </CardActions>
        </Card>
      ))}
    </div>
  )
}

export default Home