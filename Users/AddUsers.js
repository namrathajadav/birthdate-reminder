import React,{useEffect, useState} from 'react';
import './AddUsers.css';
import TextField from '@mui/material/TextField';
import Card from "../Card/Card";
import Button from "@mui/material/Button";
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import { Typography } from "@mui/material";
import axios from "axios";
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
//imports for the React Material UI slide Dialog
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import addUsers from '../Redux/Thunk/AddUsersThunk';
//imports for radio buttons Material UI
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel'
//imports for select dropdown material ui
import MenuItem from '@mui/material/MenuItem';
import Select, { SelectChangeEvent } from '@mui/material/Select';


const AddUsers=()=>{
  const dispatch=useDispatch();
  const navigate=useNavigate();


   var [file,setFile]=useState(null);
   var [image,setImage]=useState('');
   var [previewImage,setPreviewImage]=useState('');
   var [showProgress,setShowProgress]=useState(false);
   var [progress,setProgress]=useState(0);

   var [open,setOpen]=useState(false);
   var [open2,setOpen2]=useState(false);

   var [name,setName]=useState("");
   var [gender,setGender]=useState("");
   var [status,setStatus]=useState("");
   var [email,setEmail]=useState("");
   var [mobile,setMobile]=useState("");
   var [selectedDate, setSelectedDate] = useState();

   var [error,setError]=useState({});


   const handleClose=()=>{
    setOpen(false)
   }

   const handleClose2=()=>{
    setOpen2(false)
   }

   const nameChangeHandler=(e)=>{
    setName(e.target.value);;
   }


   const fileChangeHandler=(e)=>{
    var file1=e.target.files[0];
     setFile(e.target.files[0]);
     setPreviewImage(URL.createObjectURL(e.target.files[0]));
    //  console.log(file);
   }

    const genderChangeHandler = (event) => {
    const value = event.target.value;
    setGender(value);
  };

  const statusChangeHandler=(e)=>{
    setStatus(e.target.value);
  }




  useEffect(() => {
    if (showProgress) {
      const timer = setInterval(() => {
        setProgress((oldProgress) => {
          if (oldProgress >= 100) {
            clearInterval(timer);
            setShowProgress(false); // Hide after completion
            return 100;
          }
          return oldProgress + 10;
        });
      }, 500); // Update every 500ms

      return () => {
        clearInterval(timer)
        setShowProgress(false);
        setPreviewImage('');
        setFile(null);
      }
    }
  }, [showProgress]);




   const submitHandler=async(e)=>{
    var data=new FormData();
    var fileName=file.name;
    var modifiedFileName=file.name.split('.')[0];
    data.append('file',file);
    data.append("public_id", modifiedFileName);
    data.append('upload_preset','UserImages');
    setShowProgress(true);
    var response=await fetch(`https://api.cloudinary.com/v1_1/dh8zxrbtk/image/upload`,{
      method:'POST',
      body:data
    })
    var d=await response.json()
    setImage(d.url);
    setPreviewImage('');
    setShowProgress(false);
   }



   


   function formatISTtoDDMMYYYY(dateInput) {
  try {
    // Ensure we have a valid Date object
    const date = new Date(dateInput);

    if (isNaN(date.getTime())) {
      throw new Error("Invalid date input");
    }

    // Convert to IST by adding the offset
    const istOffset = 5.5 * 60 * 60 * 1000; // IST is UTC+5:30
    const istDate = new Date(date.getTime() + istOffset);

    const day = String(istDate.getUTCDate()).padStart(2, '0');
    const month = String(istDate.getUTCMonth() + 1).padStart(2, '0'); // Months are 0-based
    const year = istDate.getUTCFullYear();

    return `${day}-${month}-${year}`;
  } catch (error) {
    console.error(error.message);
    return null;
  }
}

  const validate=()=>{
     var nameRegex=/^[A-Za-z]+(?: [A-Za-z]+)*$/
     var emailRegex=/^[a-zA-Z0-9]+(?:\.[a-zA-Z0-9]+)*@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[A-Za-z]{2,}$/
     var mobileRegex=/^\+?(\d{1,3})?[-.\s]?(\d{10})$/;
     var image1=document.getElementById('file').value;


    let newErrors={}
    if(!name){
      newErrors.name='Name Field cannot be empty'
    }else if(name && !nameRegex.test(name)){
      newErrors.name='Please enter a correct name'
    }
    else if(!image1){
      newErrors.image='Please select an image to upload'
    }else if(!image){
      newErrors.image='Please upload an image'
    }
    else if(!selectedDate){
      newErrors.birthdate='Please select your birthday'
    }else if(!gender){
      newErrors.gender='Please select Your gender'
    }else if(!status){
      newErrors.status='Please select your Married Status'
    }else if(!email){
      newErrors.email='Email field cannot be empty'
    }else if(email && !emailRegex.test(email)){
      newErrors.email='Please select a valid email address'
    }else if(!mobile){
      newErrors.mobile='Mobile Number cannot be empty'
    }else if(mobile && !mobileRegex.test(mobile)){
      newErrors.mobile='Please enter a valid mobile number'
    }

    setError(newErrors);
    return Object.keys(newErrors).length==0

  }

  const openAddUserDialog=()=>{
     if(validate()){
      setOpen(true)
     }
     
  }

   function getTodayDate() {
    const today = new Date();

    // Get day, month, and year
    let day = today.getDate();
    let month = today.getMonth() + 1; // Months are zero-based
    const year = today.getFullYear();

    // Add leading zero if day or month is less than 10
    if (day < 10) day = '0' + day;
    if (month < 10) month = '0' + month;

    return `${day}-${month}-${year}`;
}

   
  const addUserHandler=()=>{
     var name1=document.getElementById('name').value;

     var filePath=document.getElementById('file').value;
    //  var paths=filePath.split(/\s*\\\s*/);
    //  var image=paths.pop();
     var createdDate = getTodayDate();
     var updatedDate = createdDate;

     var date=formatISTtoDDMMYYYY(selectedDate.$d);

     
     const data={
      id:Math.random(100),
      name:name1,
      image,
      birthdate:date,
      gender,
      marriedStatus:status,
      email,
      mobile,
      createdAt:createdDate,
      updatedAt:updatedDate
     };

    
     dispatch(addUsers(data));
     setOpen(false);
     setOpen2(true)
    
  }

  const closeAddUserHandler=()=>{
     document.getElementById('name').value='';
     document.getElementById('file').value='';
     setSelectedDate();
    
    setOpen2(false);
    navigate(`../users`);

  }


 


  
  

    return(
      <>
        <Dialog
        open={open}
        keepMounted
        onClose={handleClose}
        aria-describedby="alert-dialog-slide-description"
        role="alertdialog"
      >
        <DialogTitle><p style={{fontSize:'18px',fontWeight:'normal',color:'palevioletred'}}>Add User Confirmation</p></DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-slide-description">
            <p style={{fontSize:'16px'}}>Are You sure want to add the user " {name} " ?</p>
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button variant='contained' onClick={addUserHandler} color='success' autoFocus>
            Yes
          </Button>
          <Button variant='contained' onClick={handleClose}  color='error'>No</Button>
        </DialogActions>
      </Dialog>


      <Dialog
        open={open2}
        keepMounted
        onClose={handleClose2}
        aria-describedby="alert-dialog-slide-description"
        role="alertdialog"
      >
        <DialogTitle><p style={{fontSize:'18px',fontWeight:'normal',color:'green'}}>User Added Successfully</p></DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-slide-description">
            <p style={{fontSize:'16px'}}>The user " {name} " added Successfully .</p>
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button variant='contained' color='success' onClick={closeAddUserHandler} autoFocus>
            Ok
          </Button>
          <Button variant='contained' onClick={handleClose2}  color='error'>Cancel</Button>
        </DialogActions>
      </Dialog>

        <Card>
            <h5 style={{color:'palevioletred',fontWeight:'normal',textAlign:'left',padding:'20px'}}>Add New User</h5>
        <form id='form' style={{marginTop:'-50px'}} autoComplete='off'>
          <p style={{display:'inline-block',fontSize:'16px',marginRight:'10px'}}>Enter Name</p>
          <TextField id="name" label="Name" variant="outlined" value={name} onChange={(e)=>nameChangeHandler(e)} style={{marginBottom:'10px',display:'inline-block'}} autoComplete='off'/><br/>
          {error?.name && <p style={{fontSize:'14px',color:'red'}}>{error?.name}</p>}

          <p style={{display:'inline-block',fontSize:'16px',marginRight:'10px'}}>Upload Image</p>
          <input id='file' type='file' name='file'  onChange={(e)=>fileChangeHandler(e)}/>
          {error?.image && <p style={{fontSize:'14px',color:'red'}}>{error?.image}</p>}
          {file && <Button  onClick={(e)=>submitHandler(e)} variant='contained' size='small' color='success'>Upload</Button>}<br/>
          {image && <img src={image} style={{width:'50px',height:'50px'}}/>}
          {previewImage && (
          <div style={{display:'inline-block'}}>
            <img className="preview my20" src={previewImage} alt="" style={{width:'100px',height:'100px'}} />
          </div>
        )}<br/>

         {showProgress && (
          <Box className="my20" display="flex" alignItems="center" >
               <Box sx={{ width: '100%' }}>
      <LinearProgress
        variant="determinate"
        value={progress}
        aria-label="Export data"
      />
    </Box>
            <Box minWidth={35}>
              <Typography variant="body2" color="textSecondary">{`${progress}%`}</Typography>
            </Box>
          </Box>)
        } 

         <p style={{fontSize:'16px',display:'inline-block',marginRight:'10px'}}>Enter BirthDate</p>
         <div style={{display:'inline-block'}}>
         <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DemoContainer components={['DatePicker']}>
          <DatePicker id='date' label="Basic date picker" value={selectedDate} onChange={(date)=>setSelectedDate(date)}/>
          </DemoContainer>
         </LocalizationProvider>
        {error?.birthdate && <p style={{fontSize:'14px',color:'red'}}>{error?.birthdate} </p>}
         </div><br/>

           <p style={{display:'inline-block',fontSize:'16px',marginLeft:'40px'}}>Enter Gender</p>
      <FormControl style={{display:'inline-block',marginTop:'10px',marginLeft:'10px'}}>
      <RadioGroup row id='gender' aria-labelledby='gender' name="gender" value={gender} onChange={(event)=>genderChangeHandler(event)}>
        <FormControlLabel value="male" control={<Radio />} label="Male" />
        <FormControlLabel value="female" control={<Radio />} label="Female" />
        <FormControlLabel value="other" control={<Radio />} label="Other" />
      </RadioGroup>
    </FormControl>
    {error?.gender && <p style={{fontSize:'14px',color:'red'}}>{error?.gender}</p>}
    <br/>

        <p style={{display:'inline-block',fontSize:'16px',marginTop:'10px',marginRight:'10px'}}>Married Status</p>
        <FormControl className='select'>
   <Select
    labelId="demo-simple-select-label"
    id="marriageStatus"
    value={status}
    onChange={(e)=>statusChangeHandler(e)}
    label="Married Status"
  >
    <MenuItem value='married'>Married</MenuItem>
    <MenuItem value='unmarried'>unMarried</MenuItem>
  </Select>
</FormControl>
 {error?.status && <p style={{fontSize:'14px',color:'red'}}>{error?.status}</p>}
<br/>



          {/* <TextField id="email" label="Email" variant="outlined" value={gender} onChange={(e)=>setGender(e.target.value)} style={{display:'inline-block',marginTop:'10px'}}/><br/> */}


          <p style={{display:'inline-block',fontSize:'16px',marginRight:'10px'}}>Enter Email</p>
          <TextField id="email" label="Email" variant="outlined" value={email} onChange={(e)=>setEmail(e.target.value)} style={{display:'inline-block',marginTop:'10px'}} autoComplete='off'/><br/>
          {error?.email && <p style={{fontSize:'14px',color:'red'}}>{error?.email}</p>}

          <p style={{display:'inline-block',fontSize:'16px',marginRight:'10px'}}>Mobile No.</p>
          <TextField id="mobile" label="Mobile" variant="outlined" value={mobile} onChange={(e)=>setMobile(e.target.value)} style={{display:'inline-block',marginTop:'10px'}} autoComplete='off'/><br/>
          {error?.mobile && <p style={{fontSize:'14px',color:'red'}}>{error?.mobile}</p>}

      <p style={{textAlign:'right',marginRight:'10px'}}>
       <Button variant='contained' color='success' onClick={openAddUserDialog}>Save User</Button></p>
        
        </form>
        </Card>
        </>
    )
}

export default AddUsers;