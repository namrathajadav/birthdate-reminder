import React,{useState,useEffect} from "react";
import { useSelector,useDispatch } from "react-redux";
import store from "../Redux/store";
import UserBirthdayItem from "./UserBirthdayItem";
import { Box,Typography,Modal } from "@mui/material";
import Button from "@mui/material/Button";
import clearAllLists from "../Redux/Thunk/ClearAllListThunk";
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import { useNavigate } from "react-router-dom";
import getBirthday from "../Redux/Thunk/GetBirthdayThunk";


const bstyle = {
  position: 'absolute',
  top: '40%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width:1200,
  height:'auto',
  maxHeight: '80vh', // Limit height to viewport
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  overflowY: 'auto', // Enable vertical scrolling
};

const style = {
  position: 'absolute',
  top: '40%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width:500, 
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4 
};


const UserBirthdays=()=>{
    const dispatch=useDispatch();
    const navigate=useNavigate();

    useEffect(()=>{
       dispatch(getBirthday());
    },[])


    var listOfBirthdays=useSelector((store)=>store.Birthday.birthdays);
    console.log(listOfBirthdays);
    
       var allBirthdays=[];
       var totalBirthdays=0;

       for(let i in listOfBirthdays){
          totalBirthdays++;
         allBirthdays.push(<UserBirthdayItem id={listOfBirthdays[i].id} name={listOfBirthdays[i].name} image={listOfBirthdays[i].image}
             birthdate={listOfBirthdays[i].birthdate} gender={listOfBirthdays[i].gender} status={listOfBirthdays[i].marriedStatus}
             email={listOfBirthdays[i].email} mobile={listOfBirthdays[i].mobile} wished={listOfBirthdays[i].wished}/>)

       }

      

    var [open,setOpen]=useState(true);
    var [open2,setOpen2]=useState(false);
    var [open3,setOpen3]=useState(false);

    const handleClose=()=>{
        setOpen(false);
    }

    const handleClose2=()=>{
      setOpen2(false)
    }

    const handleClose3=()=>{
      setOpen3(false);
    }

    const openClearAllModal=()=>{
        setOpen2(true);
    }

    const ClearAllHandler=()=>{
       dispatch(clearAllLists());
       setOpen2(false);
       setOpen3(true)
    }

    const CloseClearHandler=()=>{
      setOpen3(false);
    }

    const goToUsersHandler=()=>{
      navigate('../users');
    }

   


    return(
        <>

        <Modal
        open={open3}
        onClose={handleClose3}
        aria-labelledby="scrollable-modal-title"
        aria-describedby="scrollable-modal-description"
      >
        <Box sx={style}>
          <Typography id="scrollable-modal-title" variant="h6" component="h2">
            <h4 style={{color:'palevioletred'}}>
                Cleared All Lists
            </h4>
          </Typography>
          <Typography id="scrollable-modal-description" sx={{ mt: 2 }}>
             <p style={{fontSize:'16px',color:'green',fontWeight:'normal'}}>All the birthday lists are cleared Successfully .</p>
             <p style={{textAlign:'right'}}>
             <Button variant='contained' color='success' size='small' onClick={CloseClearHandler} style={{marginRight:'10px'}}>Ok</Button>
              <Button variant='contained' onClick={handleClose3}  size='small' color='error'>Cancel</Button>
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
        <Box sx={style}>
          <Typography id="scrollable-modal-title" variant="h6" component="h2">
            <h4 style={{color:'palevioletred'}}>
                Clear All Lists Confirmation
            </h4>
          </Typography>
          <Typography id="scrollable-modal-description" sx={{ mt: 2 }}>
             <p style={{fontSize:'16px',color:'red',fontWeight:'normal'}}>
              Are you sure want to clear all the lists ?</p>
              <p style={{textAlign:'right'}}>
                <Button variant='contained' color='success' size='small' onClick={ClearAllHandler} style={{marginRight:'10px'}}>Yes</Button>
                <Button variant='contained' size='small' onClick={handleClose2}  color='error'>No</Button>
                </p>
          </Typography>
        </Box>
      </Modal>


         <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="scrollable-modal-title"
        aria-describedby="scrollable-modal-description"
      >
        <Box sx={bstyle}>
          <Typography id="scrollable-modal-title" variant="h6" component="h2">
            <h4 style={{color:'palevioletred',display:'inline-block'}}>
                {totalBirthdays} Birthday Today
            </h4>
            {totalBirthdays!=0 && <span style={{display:'inline-block',marginLeft:'850px'}}>
               <p style={{textAlign:'right'}}>
                <Button variant='contained' size='small' color='success' onClick={goToUsersHandler} style={{marginRight:'5px'}}>Go to Users</Button>
            <Button variant='contained' size='small' color='error' onClick={openClearAllModal}>Clear All</Button>
            </p>
            </span>}
          </Typography>
          <Typography id="scrollable-modal-description" sx={{ mt: 2 }}>
             
            <ul>
              {totalBirthdays==0 && 
              <div style={{textAlign:'center'}}>
              <h2>No Birthdays Found !</h2>
              <Button variant="contained" color='success' onClick={goToUsersHandler}>Go Back to Users</Button>
              </div>
              }
              {totalBirthdays!=0 && allBirthdays}
            </ul>
          </Typography>
        </Box>
      </Modal>
        </>
      
    )
}

export default UserBirthdays;
