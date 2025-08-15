import React from 'react'
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';



const Login = () => {
  return (
    <Box>
    
    <div style={{textAlign:'center',marginTop:200}}>
            <div><h1>LOGIN</h1></div>
            <div><TextField
                  required
                  id="outlined-required"
                  label="username"
                /></div>
                <br />
        <div><TextField
                  required
                  id="outlined-required"
                  label="Password"
                />
        </div>
        <br />
       
        <div>
            <Button variant="contained" >Login</Button>
        </div>
        </div>
        </Box>
      
          
        
    
  )
}

export default Login
