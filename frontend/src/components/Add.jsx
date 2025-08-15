import React, { useEffect, useState } from 'react'
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import axios from 'axios';
const Add = () => {
  const [product, setProduct] = useState({
    title: "",
    description: "",
    status: "",
    imageURL: ""
  })
  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    axios.post('http://localhost:5000/product/add', product)
      .then((res) => {
        setProduct({
          title: "",
          description: "",
          status: "",
          imageURL: ""
        })
      })
      .catch((err) => {
        console.error(err)
      })
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '200px', }}>
      <h1>Add Product</h1>
      <form onSubmit={handleSubmit}>
        <TextField
          id="outlined-basic" label="Product-name" variant="outlined" name='title' value={product.title} onChange={handleChange} required />
          <br /><br />
        <TextField 
        id="outlined-basic" label="Product-description" variant="outlined" name='description' value={product.description} onChange={handleChange} required />
        <br /><br />
        <TextField id="outlined-basic" label="Product-status" variant="outlined" name='status' value={product.status} onChange={handleChange} required />
        <br /><br />
        <TextField id="outlined-basic" label="Product-image_URL" variant="outlined" name='imageURL' value={product.image} onChange={handleChange} required /><br /><br />

        <Button variant="contained" type='submit'>Add</Button>
      </form>
    </div>
  )
}

export default Add