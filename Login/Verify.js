import React from "react";
import { TextField } from "@mui/material";
import Button from "@mui/material/Button";
import verify from './Verify.css';

const Verify=()=>{
    return(
            <div className='pageContainer'>
              <div className="content-card">
                <h4>Verify OTP</h4>
            <form  style={{textAlign:'center'}}>
                <p style={{fontSize:'16px',marginRight: '295px'}}>Enter OTP</p>
                <TextField id='mobile' label='Enter OTP'  variant="outlined" style={{width:'370px'}}/><br/>
                <p>
                <Button  variant="contained" color='success' >Verify OTP</Button>
                </p>
            </form>
            </div>
            </div>
    

    )
}

export default Verify;