import React,{useState} from "react";
import { Button } from "@mui/material";
import getUser from "../Redux/Thunk/GetUserThunk";
import { useDispatch,useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import deleteUser from "../Redux/Thunk/DeleteUserThunk";
import store from "../Redux/store";
// import list from './UserItem.css';
// import image from '../images/Namratha.jpeg';

const UserItem=(props)=>{



  const dispatch=useDispatch();
  const navigate=useNavigate();

  const [open,setOpen]=useState(false);
  const [open2,setOpen2]=useState(false);

  const handleClose=()=>{
    setOpen(false);
  }
  const handleClose2=()=>{
    setOpen2(false);
  }

     const avatarStyle = {
    width: 100,
    height: 100,
    borderRadius: "50%", // Makes it circular
    objectFit: "cover",  // Ensures image fills the circle without distortion
    border: "2px solid #ccc" // Optional border
  };

  const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 500,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};
  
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

    // var image = require(`../images/${props.image}`);
    var today = getTodayDate();
    var birthdate = props.birthdate;

  var presentYear = new Date().getFullYear();

  var [day, month, year] = String(birthdate).split("-").map(Number);
var dateObj = new Date(year, month - 1, day);

var birthYear = dateObj.getFullYear();

 var age=Number(presentYear)-Number(birthYear);

 const goToEditHandler=()=>{
    dispatch(getUser(props.id))
   navigate(`../editUser`);
 }

  var title;
    if((props.gender == 'male') && (props.marriedStatus=='married' || props.marriedStatus=='unmarried' )){
      title='Mr.'
    }
    else if(props.gender=='female' && props.marriedStatus=='unmarried'){
      title='Miss'
    }
     else if(props.gender=='female' && props.marriedStatus=='married'){
      title='Mrs.'
     }

     const openDeleteModal=()=>{
      setOpen(true);
     }
    
     const deleteUserHandler=()=>{
        dispatch(deleteUser(props.id));
        setOpen(false);
        setOpen2(true)
     }

     const closeDeleteUserHandler=()=>{
      setOpen2(false);
      // window.location.reload(true);
     }

    return(
      <>
      
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            <h4 style={{fontWeight:'normal',color:'palevioletred'}}>Delete User Confirmation</h4>
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            <p style={{fontSize:'16px',color:'red'}}>Are You sure want to delete the user " {`${title} ${props.name}`} " ?</p>
            <p style={{textAlign:'right'}}>
              <Button variant="contained" color='success' size='small' onClick={deleteUserHandler} style={{marginRight:'5px'}}>Yes</Button>
              <Button variant="contained" color='error' size='small' onClick={handleClose}>No</Button>
            </p>
          </Typography>
        </Box>
      </Modal>

      <Modal
        open={open2}
        onClose={handleClose2}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            <h4 style={{fontWeight:'normal',color:'palevioletred'}}>Deleted User Successfully</h4>
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            <p style={{fontSize:'16px',color:'green'}}>The User deleted Successfully .</p>
            <p style={{textAlign:'right'}}>
              <Button variant="contained" color='success' size='small' onClick={closeDeleteUserHandler} style={{marginRight:'5px'}}>Ok</Button>
              <Button variant="contained" color='error' size='small' onClick={handleClose2}>Cancel</Button>
            </p>
          </Typography>
        </Box>
      </Modal>

        <li style={{listStyleType:'none'}}>
           <span style={{display:'inline-block',width:'207px'}}>
           <img  src={props.image} style={avatarStyle} />
           <p style={{marginTop:'-10px',marginLeft:'15px'}}>{`${title} ${props.name}`}</p>
           </span>
           <span style={{display:'inline-block',marginLeft:'50px'}}>
            {props.birthdate}<br/>
            ({age} Years)
           </span>
           <span style={{display:'inline-block',marginLeft:'50px',width:'74px'}}>
            {props.gender=="male"?'Male':'Female'}<br/>
            {props.marriedStatus=="married"?"Married":"unMarried"}
           </span>
            <span style={{display:'inline-block',marginLeft:'50px',width:'200px'}}>
            {props.email}<br/>
            {props.mobile}
           </span>
           <span style={{display:'inline-block',marginLeft:'50px'}}>
            {`Created : ${props.createdAt}`}<br/>
            {`updated : ${props.updatedAt}`}
           </span>
           <span style={{display:'inline-block',marginLeft:'50px'}}>
            <Button variant='contained' color='warning' size='small' style={{marginBottom:'5px'}} onClick={()=>goToEditHandler()}>Edit</Button><br/>
            <Button variant='contained' color='error' size='small' onClick={openDeleteModal}>Delete</Button>
           </span>
          
        </li>
        </>
    )
}

export default UserItem;