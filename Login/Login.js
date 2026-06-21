import React,{useState} from "react";
import Button from '@mui/material/Button';
import { TextField } from "@mui/material";
import login from './Login.css';
import { account } from "../lib/appWriteConfig";
import { ID } from "appwrite";


const Login=()=>{

    const [open,setOpen]=useState(true);
    const [mobile,setMobile]=useState('');
    var [isError,setIsError]=useState(false);
    var [errorMesage,setErrorMessage]=useState('');
    var [ConfirmationResult,setConfirmationResult]=useState(null);

  

    const sendOtp=async(e)=>{
        e.preventDefault();
        var phoneRegex = /^[6-9]\d{9}$/;
        
        if(mobile==''){
           setIsError(true);
           setErrorMessage('Mobile Number cannot be empty')
        }
        else if(mobile!='' && !phoneRegex.test(mobile))
        {
            setIsError(true);
            setErrorMessage('Please Enter Correct Mobile Number.')
        }else{
            setIsError(false);
            setErrorMessage('');
            
        }
    }

    return(
            <div className='pageContainer'>
              <div className="content-card">
                <h4>Login</h4>
            <form  style={{textAlign:'center'}}>
                <p style={{fontSize:'16px',marginRight: '215px'}}>Enter Mobile Number</p>
                <TextField id='mobile' label='Mobile No.' value={mobile} onChange={(e)=>setMobile(e.target.value)} variant="outlined" style={{width:'370px'}}/><br/>
                {isError && <p style={{fontSize:'14px',color:'red'}}>{errorMesage}</p>}
                <div id='recaptcha-container'></div>
                <p>
                <Button onClick={(e)=>sendOtp(e)} variant="contained" color='primary' >Send OTP</Button>
                </p>
            </form>
            </div>
            </div>
    )
}

export default Login;