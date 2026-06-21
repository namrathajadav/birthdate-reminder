import React,{useState} from 'react';
import { Box, Button, Modal, Typography } from '@mui/material';
import TextField from '@mui/material/TextField';
import TextareaAutosize from '@mui/material/TextareaAutosize';
import { useDispatch } from 'react-redux';
import updateBirthdayWishes from '../Redux/Thunk/UpdateBirthDayWishesThunk';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import removeUserBirthday from '../Redux/Thunk/RemoveUserBirthdayThunk';
import store from '../Redux/store';

const style = {
  position: 'absolute',
  top: '40%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width:500,
  height:450,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4
};

const style2 = {
  position: 'absolute',
  top: '40%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width:500,
  height:250,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4
};

const UserBirthdayItem=(props)=>{

  const dispatch=useDispatch();
  const navigate=useNavigate();

    const [open,setOpen]=useState(false);
    const [open2,setOpen2]=useState(false);
    const [open4,setOpen4]=useState(false);
    const [open5,setOpen5]=useState(false);
    const [open6,setOpen6]=useState(false);
    const [open7,setOpen7]=useState(false);

    var [status,setStatus]=useState('');

    const handleClose=()=>{
        setOpen(false);
    }

    const handleClose2=()=>{
        setOpen2(false);
    }

    const handleClose4=()=>{
      setOpen4(false);
    }
    const handleClose5=()=>{
      setOpen5(false);
    }

     const handleClose6=()=>{
      setOpen6(false);
    }

    const handleClose7=()=>{
      setOpen7(false);
    }

     const avatarStyle = {
    width: 100,
    height: 100,
    borderRadius: "50%", // Makes it circular
    objectFit: "cover",  // Ensures image fills the circle without distortion
    border: "2px solid #ccc" // Optional border
  };
   

     var title;

    if((props.gender == 'male') && (props.status=='married' || props.status=='unmarried')){
        title='Mr.'
    }
    else if(props.gender == 'female' && props.status=='unmarried'){
        title='Miss'
    }
    else if(props.gender=='female' && props.status=='married'){
        title='Mrs.'
    }

    var subject='Sending Birthday Messages..';
    var message='Happy Birthday! 🎂 \n'
    message+= `To \n ${title} ${props.name},\n`;
    message+= `Many Many Happy returns of the day\n`;
    message+=`\n`;
    message+='May your day be as bright and wonderful as you are and i wish you a happy and great success in your life and future endevaurs\n\n';
    message+='Thank You';

      var birthdate = props.birthdate;

  var presentYear = new Date().getFullYear();

  var [day, month, year] = birthdate.split("-").map(Number);
var dateObj = new Date(year, month - 1, day);

var birthYear = dateObj.getFullYear();

 var age=Number(presentYear)-Number(birthYear);

 const openSendSmsModal=()=>{
    setOpen(true);
 }

 const sendSmsConfirmation=()=>{
    setOpen(false);
    setOpen2(true);
 }

 const sendSmsHandler=async(to,message)=>{
   
    try {
            const res = await axios.post('http://localhost:5000/send-sms', { to, message });
            if (res.data.success) {
                setStatus(`✅ SMS sent! SID: ${res.data.sid}`);
            }
        } catch (err) {
            setStatus('❌ Failed to send SMS');
        }
    

 }

 const openSendMailModal=()=>{
  setOpen4(true);
 }

 const sendMailHandler=()=>{

   const data={
    id:props.id,
    name:props.name,
    image:props.image,
    birthdate:props.birthdate,
    gender:props.gender,
    marriedStatus:props.status,
    email:props.email,
    mobile:props.mobile,
    createAt:props.createdAt,
    updatedAt:props.updatedAt,
    wished:true
   }  

   dispatch(updateBirthdayWishes(data));
    window.location.href=`mailto:${props.email}?subject=${subject}&body=${message}`
    setOpen4(false);
    setOpen5(true);
 }

 const closeMailHandler=()=>{
  setOpen5(false);
  window.location.reload(true);
 }

 const showWishHandlers=(e)=>{
  e.preventDefault();

   var btn=document.getElementById('showNotWished');
   btn.style.display='block';
   console.log(btn.style.display);
 }

 const openRemoveUserHandler=()=>{
   setOpen6(true);
 }

 const removeUserHandler=()=>{
  dispatch(removeUserBirthday(props.id))
  setOpen6(false);
  setOpen7(true);

 }

 const closeRemoveUserHandler=()=>{
    setOpen7(false);
    window.location.reload(true);
 }


    return(
        <>
         <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="scrollable-modal-title"
        aria-describedby="scrollable-modal-description"
      >
        <Box sx={style}>
          <Typography id="scrollable-modal-title" variant="h6" component="h2">
            <h4 style={{color:'palevioletred'}}>
               Sending Birthday Messages..
            </h4>
          </Typography>
          <Typography id="scrollable-modal-description" sx={{ mt: 2 }}>
             
               <form>
                 <p style={{display:'inline-block',fontSize:'16px',marginRight:'10px'}}>User Name</p>
                 <TextField label='Name' value={props.name} variant="outlined" style={{marginBottom:'15px',display:'inline-block',marginLeft:'41px'}} disabled/><br/>

                 <p style={{display:'inline-block',fontSize:'16px',marginRight:'10px'}}>Mobile No.</p>
                 <TextField label='Mobile' value={props.mobile} variant="outlined" style={{marginBottom:'15px',display:'inline-block',marginLeft:'41px'}}/><br/>

                  <p style={{display:'inline-block',fontSize:'16px',marginRight:'10px'}}>Message</p>
                 <TextareaAutosize label='message' style={{    width: '350px',height: '170px',marginLeft: '51px'}}
                 onfocus={true}
                 value={message}
      aria-label="minimum height"
    />

                
               </form>
             <p style={{textAlign:'right'}}>
              <Button variant='contained' color='success' size='small' onClick={sendSmsConfirmation} style={{marginRight:'5px'}}>Send SMS</Button>
              <Button variant='contained' color='error' size='small' onClick={handleClose}>Cancel</Button>
              </p>
          </Typography>
        </Box>
      </Modal>

       <Modal
        open={open2}
        onClose={handleClose2}
        aria-labelledby="scrollable-modal-title"
        aria-describedby="scrollable-modal-description"
      >
        <Box sx={style2}>
          <Typography id="scrollable-modal-title" variant="h6" component="h2">
            <h4 style={{color:'palevioletred'}}>
                Birthday Message Confirmation
            </h4>
          </Typography>
          <Typography id="scrollable-modal-description" sx={{ mt: 2 }} style={{color:'red'}}>
             
               Are You sure want to send the birthday wishes to {`${title} ${props.name} ?\n\n`} <br/>
                Send Birthday wishes to {`${title} ${props.name}`} by sendimg sms to mobile {props.mobile}
               
             <p style={{textAlign:'right'}}>
              <Button variant='contained' color='success' size='small' onClick={()=>sendSmsHandler(props.mobile,message)} style={{marginRight:'5px'}}>Yes</Button>
              <Button variant='contained' color='error' size='small' onClick={handleClose2}>No</Button>
              </p>
          </Typography>
        </Box>
      </Modal>



          <Modal
        open={open4}
        onClose={handleClose4}
        aria-labelledby="scrollable-modal-title"
        aria-describedby="scrollable-modal-description"
      >
        <Box sx={style2}>
          <Typography id="scrollable-modal-title" variant="h6" component="h2">
            <h4 style={{color:'palevioletred'}}>
                Birthday Message Confirmation
            </h4>
          </Typography>
          <Typography id="scrollable-modal-description" sx={{ mt: 2 }} style={{color:'red'}}>
             
               Are You sure want to send the birthday wishes to {`${title} ${props.name} ?\n\n`} <br/>
                Send Birthday wishes to {`${title} ${props.name}`} by sendimg mail to {props.email}
               
             <p style={{textAlign:'right'}}>
              <Button variant='contained' color='success' size='small' onClick={sendMailHandler} style={{marginRight:'5px'}}>Yes</Button>
              <Button variant='contained' color='error' size='small' onClick={handleClose4}>No</Button>
              </p>
          </Typography>
        </Box>
      </Modal>


      <Modal
        open={open5}
        onClose={handleClose5}
        aria-labelledby="scrollable-modal-title"
        aria-describedby="scrollable-modal-description"
      >
        <Box sx={style2}>
          <Typography id="scrollable-modal-title" variant="h6" component="h2">
            <h4 style={{color:'palevioletred'}}>
                Birthday Message Sent Successfully
            </h4>
          </Typography>
          <Typography id="scrollable-modal-description" sx={{ mt: 2 }} style={{color:'green'}}>
             
                Successfully sent the birthday wishes to {`${title} ${props.name}`} by sending mail to {props.email}
               
             <p style={{textAlign:'right'}}>
              <Button variant='contained' color='success' size='small' onClick={closeMailHandler} style={{marginRight:'5px'}}>Ok</Button>
              <Button variant='contained' color='error' size='small' onClick={handleClose5}>Cancel</Button>
              </p>
          </Typography>
        </Box>
      </Modal>

       <Modal
        open={open6}
        onClose={handleClose6}
        aria-labelledby="scrollable-modal-title"
        aria-describedby="scrollable-modal-description"
      >
        <Box sx={style2}>
          <Typography id="scrollable-modal-title" variant="h6" component="h2">
            <h4 style={{color:'palevioletred'}}>
                Remove User Confirmation
            </h4>
          </Typography>
          <Typography id="scrollable-modal-description" sx={{ mt: 2 }} style={{color:'red'}}>
             
                Are you sure want to remove the user {`${title} ${props.name}`} from the list .
               
             <p style={{textAlign:'right'}}>
              <Button variant='contained' color='success' size='small' onClick={removeUserHandler} style={{marginRight:'5px'}}>Yes</Button>
              <Button variant='contained' color='error' size='small' onClick={handleClose6}>No</Button>
              </p>
          </Typography>
        </Box>
      </Modal>


      <Modal
        open={open7}
        onClose={handleClose7}
        aria-labelledby="scrollable-modal-title"
        aria-describedby="scrollable-modal-description"
      >
        <Box sx={style2}>
          <Typography id="scrollable-modal-title" variant="h6" component="h2">
            <h4 style={{color:'palevioletred'}}>
               Removed User Successfully
            </h4>
          </Typography>
          <Typography id="scrollable-modal-description" sx={{ mt: 2 }} style={{color:'green'}}>
                The user removed Successfully from the list .
             <p style={{textAlign:'right'}}>
              <Button variant='contained' color='success' size='small' onClick={closeRemoveUserHandler} style={{marginRight:'5px'}}>Ok</Button>
              <Button variant='contained' color='error' size='small' onClick={handleClose7}>Cancel</Button>
              </p>
          </Typography>
        </Box>
      </Modal>

        <li style={{listStyleType:'none'}}>
            <span style={{display:'inline-block',width:'179px'}}>
           <img  src={props.image} style={avatarStyle} />
           <p style={{marginTop:'-10px',marginLeft:'15px'}}>{`${title} ${props.name}`}</p>
           </span>
           <span style={{display:'inline-block',marginLeft:'50px'}}>
            {props.birthdate}<br/>
            ({age} Years)
           </span>
           <span style={{display:'inline-block',marginLeft:'50px',width:'74px'}}>
            {props.gender=="male"?'Male':'Female'}<br/>
            {props.status=="married"?"Married":"unMarried"}
           </span>
            <span style={{display:'inline-block',marginLeft:'50px',width:'200px'}}>
            {props.email}<br/>
            {props.mobile}
           </span>
           <span style={{display:'inline-block',textAlign:'center !important',marginLeft:'50px'}}>
            <Button variant='contained' color={props.wished?'success':'error'} size='small' style={{marginBottom:'25px'}}>{props.wished?'Wished':'Not Wished'}</Button><br/>
           </span>


           {!props.wished && <span  style={{display:'inline-block',marginLeft:'50px'}}>
            <Button variant='contained' color='primary' size='small' onClick={openSendSmsModal} style={{marginBottom:'5px'}}>Send SMS</Button><br/>
            <Button variant='contained' color='error' size='small' onClick={openSendMailModal}>Send Email</Button>
           </span>}

            {props.wished && <span id='showWished' style={{display:'inline-block',marginLeft:'50px'}}>
               <Button variant='contained' color='error' size='small' onClick={openRemoveUserHandler} style={{marginBottom:'25px',marginLeft:'40px'}}>Remove</Button>
           </span>}


        </li>
        </>
    )
}

export default UserBirthdayItem;