import React,{useEffect, useState} from 'react';
import './EditUser.css';
import TextField from '@mui/material/TextField';
import Card2 from "../Card/Card2";
import Button from "@mui/material/Button";
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import { Typography } from "@mui/material";
import axios from "axios";
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
//imports for the React Material UI slide Dialog
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import { useDispatch,useSelector} from 'react-redux';
import { useNavigate } from 'react-router-dom';
//imports for radio buttons Material UI
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel'
//imports for select dropdown material ui
import MenuItem from '@mui/material/MenuItem';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import UsersReducer from '../Redux/Users/UsersReducer';
import store from '../Redux/store';
import updateUser from '../Redux/Thunk/UpdateUserThunk';

const EditUser=()=>{

  const navigate=useNavigate();
  const dispatch=useDispatch();

    var [item,setItem]=useState({});
    var [userGender,setUserGender]=useState('');
    var [userStatus,setUserStatus]=useState('');
    var [userImage,setUserImage]=useState('');
    var [userBirthdate,setUserBirthdate]=useState('');
    var [previewImage,setPreviewImage]=useState('');
    var [showProgress,setShowProgress]=useState(false);
    var [progress,setProgress]=useState(0);
    var [error,setError]=useState({});
    var userItem=useSelector((store)=>store.Users.user);

      const convertDateFormat = (dateStr) => {
    // Validate format using regex: dd-mm-yyyy
    const regex = /^(\d{2})-(\d{2})-(\d{4})$/;
    const match = dateStr.match(regex);

    if (!match) {
      return "Invalid date format. Use dd-mm-yyyy.";
    }

    const [_, dd, mm, yyyy] = match;
    return `${mm}/${dd}/${yyyy}`;
  };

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

  

      


    useEffect(()=>{
      setItem(userItem);
      setUserGender(userItem.gender)
      setUserStatus(userItem.marriedStatus)
      setUserImage(userItem.image)
      var birthdate=userItem.birthdate;
      var date=convertDateFormat(birthdate);
      setUserBirthdate(date);

      // console.log(userBirthdate)

    },[]);
    // console.log(userBirthdate)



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
            // setFile(null);
          }
        }
      }, [showProgress]);


   

     const imageFileChangeHandler=(e)=>{

     
        setUserImage(e.target.files[0]);
        setPreviewImage(URL.createObjectURL(e.target.files[0]));
        console.log(userImage);
     }

     const uploadImageHandler=async()=>{
       var formData=new FormData();
       var fileName=userImage.name;
       var modifiedFileName=fileName.split('.')[0];
        formData.append("file",userImage);
       formData.append("public_id",modifiedFileName);
       formData.append('upload_preset','UserImages');
       setShowProgress(true);
       const response=await fetch(`https://api.cloudinary.com/v1_1/dh8zxrbtk/image/upload`,{
        method:'POST',
        body:formData
       });
       const d=await response.json();
       setUserImage(d.url);
       setPreviewImage('');
       setShowProgress(false);


     }


    const [open,setOpen]=useState(false);
    const [open2,setOpen2]=useState(false);

    const handleClose=()=>{
      setOpen(false);
    }
    const handleClose2=()=>{
      setOpen2(false);
    }

    const userGenderHandler=(e)=>{
      setUserGender(e.target.value)
    }
    const userStatusHandler=(e)=>{
      setUserStatus(e.target.value)
    }




      const goToUsersHandler=()=>{
        navigate('../users');
      }

      const validate=()=>{
     var nameRegex=/^[A-Za-z]+(?: [A-Za-z]+)*$/
     var emailRegex=/^[a-zA-Z0-9]+(?:\.[a-zA-Z0-9]+)*@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[A-Za-z]{2,}$/
     var mobileRegex=/^\+?(\d{1,3})?[-.\s]?(\d{10})$/;
     var image1=document.getElementById('file').value;


    let newErrors={}
    if(!(item.name)){
      newErrors.name='Name Field cannot be empty'
    }else if((item.name) && !nameRegex.test(item.name)){
      newErrors.name='Please enter a valid name'
    }
    else if(!userGender){
      newErrors.gender='Please select your gender'
    }else if(!userStatus){
      newErrors.status='Please select Your married status'
    }else if(!(item.email)){
       newErrors.email='Email Field cannot be empty'
    }else if((item.email) && !emailRegex.test(item.email)){
      newErrors.email='Please enter a valid email address'
    }else if(!(item.mobile)){
      newErrors.mobile='Mobile Number cannot be empty'
    }else if((item.mobile) && !mobileRegex.test(item.mobile)){
      newErrors.mobile='Please enter a valid Mobile Number'
    }
    

    setError(newErrors);
    return Object.keys(newErrors).length==0

  }

      
      const openEditUserHandler=()=>{
        if(validate()){
          setOpen(true);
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

      const updateUserHandler=()=>{

          var date=userBirthdate;
        var newDate=formatISTtoDDMMYYYY(date.$d);

        

        var updatedItem={
          id:item.id,
          name:item.name,
          image:userImage,
          birthdate:newDate,
          gender:userGender,
          marriedStatus:userStatus,
          email:item.email,
          mobile:item.mobile,
          createdAt:item.createdAt,
          updatedAt:getTodayDate()
        }
      
        dispatch(updateUser(updatedItem));
        setOpen(false);
        setOpen2(true);

        
      }

      const closeEditUserModal=()=>{
        setOpen2(false);
        navigate(`../users`);
      }
    

    
    return(
      <>
      {/*dialogue to open edit user Confirmation  */}

       <Dialog
        open={open}
        keepMounted
        onClose={handleClose}
        aria-describedby="alert-dialog-slide-description"
        role="alertdialog"
      >
        <DialogTitle><p style={{fontSize:'18px',fontWeight:'normal',color:'palevioletred'}}>Edit User Confirmation</p></DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-slide-description">
            <p style={{fontSize:'16px',color:'red'}}>Are You sure want to edit the user " {item.name} " ?</p>
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button variant='contained' color='success' onClick={updateUserHandler} autoFocus>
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
        <DialogTitle><p style={{fontSize:'18px',fontWeight:'normal',color:'palevioletred'}}>User Edited Successfully</p></DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-slide-description">
            <p style={{fontSize:'16px',color:'green'}}>The user " {item.name} " edited Successfully </p>
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button variant='contained' color='success' onClick={closeEditUserModal}>
            Ok
          </Button>
          <Button variant='contained' onClick={handleClose2}  color='error'>Cancel</Button>
        </DialogActions>
      </Dialog>

        
        <Card2>
            <h5 style={{color:'palevioletred',fontWeight:'normal',textAlign:'left',padding:'20px'}}>Edit User</h5>
        <form id='form' style={{marginTop:'-50px'}}>
            
           <p style={{display:'inline-block',fontSize:'16px',marginRight:'10px'}}>User Id</p>
          <TextField id="id" label="Id" value={item.id} variant="outlined" style={{marginBottom:'10px',display:'inline-block',marginLeft:'41px'}} disabled/><br/>

          <p style={{display:'inline-block',fontSize:'16px',marginRight:'10px'}}>Enter Name</p>
          <TextField id="name" value={item.name} onChange={(e)=>setItem({...item,name:e.target.value})} variant="outlined" style={{marginBottom:'10px',display:'inline-block'}}/>
          {error?.name && <p style={{fontSize:'14px',color:'red'}}>{error?.name}</p>}
            <br/>


          <p style={{display:'inline-block',fontSize:'16px',marginRight:'10px'}}>Upload Image</p>
          <input id='file' type='file' name='file'  onChange={(e)=>imageFileChangeHandler(e)}/>
          {!previewImage && <p id='modifiedImage' style={{fontSize:'16px',fontWeight:'normal',display:'inline-block'}}>{String(userImage).split('/').pop()}</p>}
           {!previewImage && <img id='oldImage' src={userImage} style={{width:'50px',height:'50px'}}/>}
          {previewImage && <Button variant='contained' size='small' color='success' onClick={uploadImageHandler}>Upload</Button>}<br/>
          {previewImage && (
          <div style={{display:'inline-block'}}>
            <img className="preview my20" src={previewImage} alt="" style={{width:'100px',height:'100px'}} />
          </div>
        )}
        <br/>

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
        {error?.image && <p  style={{fontSize:'14px',color:'red'}}>{error?.image}</p>}

         <p style={{fontSize:'16px',display:'inline-block',marginRight:'10px'}}>Enter BirthDate</p>
         <div style={{display:'inline-block'}}>
         <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DemoContainer components={['DatePicker']}>
          <DatePicker id='date' label="Basic date picker" value={dayjs(userBirthdate)} onChange={(date)=>setUserBirthdate(date)}/>
          </DemoContainer>
         </LocalizationProvider>
         </div>
         <br/>

           <p style={{display:'inline-block',fontSize:'16px',marginLeft:'40px'}}>Enter Gender</p>
      <FormControl style={{display:'inline-block',marginTop:'10px',marginLeft:'10px'}}>
      <RadioGroup row aria-labelledby='gender' name="gender" value={userGender} onChange={(e)=>userGenderHandler(e)}>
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
    label="Married Status"
    value={userStatus}
    onChange={(e)=>userStatusHandler(e)}
  >
    <MenuItem value='married'>Married</MenuItem>
    <MenuItem value='unmarried'>unMarried</MenuItem>
  </Select>
</FormControl>
{error?.status && <p style={{fontSize:'14px',color:'red'}}>{error?.status}</p>}
<br/>



          {/* <TextField id="email" label="Email" variant="outlined" value={gender} onChange={(e)=>setGender(e.target.value)} style={{display:'inline-block',marginTop:'10px'}}/><br/> */}


          <p style={{display:'inline-block',fontSize:'16px',marginRight:'10px'}}>Enter Email</p>
          <TextField id="email" label="Email" value={item.email} onChange={(e)=>setItem({...item,email:e.target.value})} variant="outlined" style={{display:'inline-block',marginTop:'10px'}}/>
            {error?.email && <p style={{fontSize:'14px',color:'red'}}>{error?.email}</p>}
            <br/>

          <p style={{display:'inline-block',fontSize:'16px',marginRight:'10px'}}>Mobile No.</p>
          <TextField id="mobile" label="Mobile" value={item.mobile} onChange={(e)=>setItem({...item,mobile:e.target.value})} variant="outlined" style={{display:'inline-block',marginTop:'10px'}}/>
            {error?.mobile && <p style={{fontSize:'14px',color:'red'}}>{error?.mobile}</p>}
            <br/>

      <p style={{textAlign:'right',marginRight:'10px'}}>
       <Button variant='contained' color='warning' onClick={openEditUserHandler} style={{marginRight:'5px'}}>Update</Button>
         <Button variant='contained' color='error' onClick={goToUsersHandler}>Cancel</Button>
       </p>
        
        </form>
        </Card2>
        </>
    )
}

export default EditUser;