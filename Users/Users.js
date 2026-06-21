import React,{useEffect, useState} from 'react';
import { Box, Button, Modal, TextField, Typography } from '@mui/material';
import fetchUsers from '../Redux/Thunk/FetchUsersThunk';
import store from '../Redux/store';
import { useDispatch, useSelector } from 'react-redux';
import UserItem from './UserItem';
import { useNavigate } from 'react-router-dom';
import addBirthdays from '../Redux/Thunk/AddBirthdaysThunk';
import getBirthday from '../Redux/Thunk/GetBirthdayThunk';
import deleteAllUsers from '../Redux/Thunk/DeleteAllUsersThunk';
import filterByTitle from '../Redux/Thunk/FilterByTitleThunk';
import filterByGender from '../Redux/Thunk/FilterByGenderThunk';
import filterByStatus from '../Redux/Thunk/FilterByStatusThunk';
import filterByName from '../Redux/Thunk/FilterByNameThunk';
import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import filterByBirthdate from '../Redux/Thunk/FilterByBirthdateThunk';
import filterByAge from '../Redux/Thunk/FilterByAgeThunk';
import filterByEmail from '../Redux/Thunk/FilterByEmailThunk';
import filterByMobile from '../Redux/Thunk/FilterByMobileThunk';


  const style2 = {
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

    const style = {
  position: 'absolute',
  top: '40%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width:1200,
  height:600,
  // maxHeight: '80vh', // Limit height to viewport
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  overflowY: 'auto', // Enable vertical scrolling
};

const Users=()=>{
    const dispatch=useDispatch();
    const navigate=useNavigate();

    const [open,setOpen]=useState(true);
    const [open2,setOpen2]=useState(false);
    const [open3,setOpen3]=useState(false);

    const [showButton,setShowButton]=useState(false);
    const [showButton2,setShowButton2]=useState(false);
    const [showButton3,setShowButton3]=useState(false);
    const [showButton4,setShowButton4]=useState(false);
    const [showButton5,setShowButton5]=useState(false);
     const [showButton6,setShowButton6]=useState(false);
      const [showButton7,setShowButton7]=useState(false);
      const [showButton8,setShowButton8]=useState(false);
        const [showButton9,setShowButton9]=useState(false);

        var [searchButton,setSearchButton]=useState(false);
        var [searchButton2,setSearchButton2]=useState(false);
        var [searchButton3,setSearchButton3]=useState(false);
        var [searchButton4,setSearchButton4]=useState(false);
        var [searchButton5,setSearchButton5]=useState(false);
        var [searchButton6,setSearchButton6]=useState(false);
         var [searchButton7,setSearchButton7]=useState(false);

     var [userName,setUserName]=useState('');
      var [selectedDate, setSelectedDate] = useState();
      var [age,setAge]=useState('');
      var [gender,setGender]=useState('');
      var [status,setStatus]=useState('');
      var [email,setEmail]=useState('');
      var [mobile,setMobile]=useState('');

    const [currentTime, setCurrentTime] = useState(new Date());



    const handleClose=()=>{
        setOpen(false);
    }

    const handleClose2=()=>{
        setOpen2(false);
    }
    const handleClose3=()=>{
        setOpen3(false);
    }

    useEffect(() => {
const timer = setInterval(() => {
setCurrentTime(new Date());
}, 1000);

// Cleanup interval on component unmount
return () => clearInterval(timer);
}, []);

   const date = currentTime.toLocaleDateString("en-US", {
day: "numeric",
month: "long",
year: "numeric",
});

  const time = currentTime.toLocaleTimeString("en-US");
  const day = currentTime.toLocaleDateString("en-US", { weekday: "long" });

    useEffect(()=>{
       dispatch(fetchUsers());
    },[])

        var users = useSelector((store)=>store.Users.users);

      

        var allUsers=[];
        var totalUsers=0;
            for(let i in users){
                totalUsers+=1;
              allUsers.push(<><UserItem id={users[i].id} name={users[i].name} image={users[i].image} birthdate={users[i].birthdate}
               gender={users[i].gender} marriedStatus={users[i].marriedStatus} email={users[i].email} mobile={users[i].mobile}
               createdAt={users[i].createdAt} updatedAt={users[i].updatedAt}/>
               <hr/>
               </>)
            }


const addUserHandler=()=>{
    navigate('../addUsers')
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
     dispatch(addBirthdays(getTodayDate()));
   },[])

 const showBirthdayHandler=()=>{  
    dispatch(getBirthday());
    navigate('../birthdays');
 }

 const openDeleteAllModal=()=>{
  setOpen2(true);
 }

 const deleteAllUsersHandler=()=>{
  setOpen2(false);
  dispatch(deleteAllUsers(users));
  setOpen3(true);
 }

 const closeAllUsersHandler=()=>{
  setOpen3(false);
   window.location.reload(true);
 }

 const showTitleButtons=()=>{
  setShowButton(true);
  setShowButton2(false);
  setShowButton3(false);
  setShowButton4(false);
  setShowButton5(false);
  setShowButton6(false)
  setShowButton7(false);
  setShowButton8(false);
  setShowButton9(false);
 }

 
 const showGenderButtons=()=>{
   setShowButton(false);
   setShowButton2(false);
   setShowButton3(false);
   setShowButton4(false);
   setShowButton5(true);
   setShowButton6(false);
   setShowButton7(false);
   setShowButton8(false);
   setShowButton9(false);
 }

 const showMarriedStatusButtons=()=>{
   setShowButton(false);
   setShowButton2(false);
   setShowButton3(false);
   setShowButton4(false);
   setShowButton5(false);
  setShowButton6(true);
  setShowButton7(false);
  setShowButton8(false);
  setShowButton9(false);
 }

 const showUserNameButtons=()=>{
  setShowButton(false);
  setShowButton2(true);
   setShowButton3(false);
   setShowButton4(false);
  setShowButton5(false);
  setShowButton6(false);
  setShowButton7(false);
  setShowButton8(false);
  setShowButton9(false);
 }

 const showUserBirthdayButtons=()=>{
  setShowButton(false);
  setShowButton2(false);
  setShowButton3(true);
  setShowButton4(false);
  setShowButton5(false);
  setShowButton6(false);
  setShowButton7(false);
  setShowButton8(false);
  setShowButton9(false);
 }
 const showUserAgeButtons=()=>{
  setShowButton(false);
  setShowButton2(false);
  setShowButton3(false);
  setShowButton4(true);
   setShowButton5(false);
  setShowButton6(false);
  setShowButton7(false);
  setShowButton8(false);
  setShowButton9(false);
 }

 const showEmailButtons=()=>{
  setShowButton(false);
  setShowButton2(false);
  setShowButton3(false);
  setShowButton4(false);
   setShowButton5(false);
  setShowButton6(false);
  setShowButton7(true);
  setShowButton8(false);
  setShowButton9(false);
 }

 const showMobileButtons=()=>{
  setShowButton(false);
  setShowButton2(false);
  setShowButton3(false);
  setShowButton4(false);
   setShowButton5(false);
  setShowButton6(false);
  setShowButton7(false);
  setShowButton8(true);
  setShowButton9(false);
 }
 const showSearchFilters=()=>{
  setShowButton(false);
  setShowButton2(false);
  setShowButton3(false);
  setShowButton4(false);
   setShowButton5(false);
  setShowButton6(false);
  setShowButton7(false);
  setShowButton8(false);
   setShowButton9(true);
 }

 const showUserNameSearch=()=>{
   setSearchButton(true);
   setSearchButton2(false);
   setSearchButton3(false);
   setSearchButton4(false);
   setSearchButton5(false);
   setSearchButton6(false);
   setSearchButton7(false);
 }

 const showDateOfBirthSearch=()=>{
  setSearchButton(false);
  setSearchButton2(true);
  setSearchButton3(false);
  setSearchButton4(false);
  setSearchButton5(false);
setSearchButton6(false);
setSearchButton7(false);
 }
 const showAgeSearch=()=>{
  setSearchButton(false);
  setSearchButton2(false);
  setSearchButton3(true);
   setSearchButton4(false);
   setSearchButton5(false);
   setSearchButton6(false);
   setSearchButton7(false);
 }

 const showGenderSearch=()=>{
  setSearchButton(false);
  setSearchButton2(false);
  setSearchButton3(false);
  setSearchButton4(true);
   setSearchButton5(false);
   setSearchButton6(false);
   setSearchButton7(false);
 }
 const showMarriedStatusSearch=()=>{
  setSearchButton(false);
  setSearchButton2(false);
  setSearchButton3(false);
  setSearchButton4(false);
  setSearchButton5(true);
  setSearchButton6(false);
  setSearchButton7(false);
 }
 const showEmailSearch=()=>{
   setSearchButton(false);
  setSearchButton2(false);
  setSearchButton3(false);
  setSearchButton4(false);
  setSearchButton5(false);
  setSearchButton6(true);
   setSearchButton7(false);
 }
 const showMobileSearch=()=>{
  setSearchButton(false);
  setSearchButton2(false);
  setSearchButton3(false);
  setSearchButton4(false);
  setSearchButton5(false);
  setSearchButton6(false);
  setSearchButton7(true);
 }

 const filterTitleHandler=(gender,marriedStatus)=>{
   dispatch(filterByTitle(gender,marriedStatus))
 }
 const filterGenderHandler=(gender)=>{
  dispatch(filterByGender(gender));
 }

 const filterMarriedStatusHandler=(status)=>{
   dispatch(filterByStatus(status));
 }

 const filterNameHandler=(name)=>{
   dispatch(filterByName(name));
   setUserName('');
 }
 const filterUserBirthdayHandler=(date)=>{
   var birthdate=formatISTtoDDMMYYYY(date.$d);
   dispatch(filterByBirthdate(birthdate));
   setSelectedDate('');
 }

 const filterAgeHandler=(age)=>{
  
  dispatch(filterByAge(age));
  setAge('');

 }

 const filterEmailHandler=(email)=>{
  dispatch(filterByEmail(email));
  setEmail('');
 }

 const filterMobileHandler=(mobile)=>{
   dispatch(filterByMobile(mobile));
   setMobile('');
 }

 const searchNameHandler=(name)=>{
  dispatch(filterByName(name));
  setUserName('');
 }

 const searchdateOfBirthHandler=(date)=>{
  dispatch(filterByBirthdate(date));
  setSelectedDate('');
 }

 const searchAgeHandler=(age)=>{
  dispatch(filterByAge(age));
  setAge('');
 }

 const searchGenderHandler=(gender)=>{
  dispatch(filterByGender(gender));
  setGender('');
 }

 const searchMarriedStatusHandler=(status)=>{
  dispatch(filterByStatus(status));
  setStatus('');
 }

 const searchEmailHandler=(email)=>{
  dispatch(filterByEmail(email));
  setEmail('');
 }
 const searchMobileHandler=(mobile)=>{
  dispatch(filterByMobile(mobile));
  setMobile('');
 }

 

 const showAllUsers=()=>{
   dispatch(fetchUsers());
  setShowButton(false);
   setShowButton2(false);
   setShowButton3(false);
   setShowButton4(false);
   setShowButton5(false);
   setShowButton6(false);
   setShowButton7(false);
   setShowButton8(false);
   setShowButton9(false);

 }

 const closeAllHandler=()=>{
   dispatch(fetchUsers());
   setShowButton(false);
   setShowButton2(false);
   setShowButton3(false);
   setShowButton4(false);
   setShowButton5(false);
   setShowButton6(false);
   setShowButton7(false);
   setShowButton8(false);
   setShowButton9(false);
 }

 const showAllUsers2=()=>{
  dispatch(fetchUsers());
  setShowButton9(true);
 }

 const closeAllHandler2=()=>{
  dispatch(fetchUsers());
  setShowButton9(false);
 }



    return(
       <>
       <Modal
               open={open2}
               onClose={handleClose2}
               aria-labelledby="modal-modal-title"
               aria-describedby="modal-modal-description"
             >
               <Box sx={style2}>
                 <Typography id="modal-modal-title" variant="h6" component="h2">
                   <h4 style={{fontWeight:'normal',color:'palevioletred'}}>Delete All Users Confirmation</h4>
                 </Typography>
                 <Typography id="modal-modal-description" sx={{ mt: 2 }}>
                   <p style={{fontSize:'16px',color:'red'}}>Are You sure want to delete all the users ?</p>
                   <p style={{textAlign:'right'}}>
                     <Button variant="contained" color='success' size='small' onClick={deleteAllUsersHandler} style={{marginRight:'5px'}}>Yes</Button>
                     <Button variant="contained" color='error' size='small' onClick={handleClose2}>No</Button>
                   </p>
                 </Typography>
               </Box>
             </Modal> 


             <Modal
               open={open3}
               onClose={handleClose3}
               aria-labelledby="modal-modal-title"
               aria-describedby="modal-modal-description"
             >
               <Box sx={style2}>
                 <Typography id="modal-modal-title" variant="h6" component="h2">
                   <h4 style={{fontWeight:'normal',color:'palevioletred'}}>Deleted All Users Successfully</h4>
                 </Typography>
                 <Typography id="modal-modal-description" sx={{ mt: 2 }}>
                   <p style={{fontSize:'16px',color:'green'}}>All the users deleted Successfully .</p>
                   <p style={{textAlign:'right'}}>
                     <Button variant="contained" color='success' size='small' onClick={closeAllUsersHandler} style={{marginRight:'5px'}}>Ok</Button>
                     <Button variant="contained" color='error' size='small' onClick={handleClose3}>Cancel</Button>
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
        <Box sx={style}>
          <Typography id="scrollable-modal-title" variant="h6" component="h2">
            <h4 style={{color:'palevioletred',display:'inline-block'}}>
                {totalUsers} User(s)
            </h4>
            <span style={{display:'inline-block',marginLeft:'690px'}}>
<p style={{fontSize:'16px'}}>
  {`Date: ${date}`}<br/>
  {`Time: ${time}`}<br/>
  {`Today is: ${day}`}
  </p>

            </span>
          </Typography>
          <Typography id="scrollable-modal-description" sx={{ mt: 2 }}>
               <p style={{textAlign:'center'}}>
               <Button variant='contained' style={{backgroundColor:'gray',color:'black',marginRight:'5px'}} size='small' onClick={()=>showAllUsers()}>All Users</Button>
               <Button variant='contained' style={{backgroundColor:'lightblue',color:'black',marginRight:'5px'}} size='small' onClick={showTitleButtons}>Title</Button>
              <Button variant='contained' style={{backgroundColor:'palevioletred',color:'black',marginRight:'5px'}} size='small' onClick={showUserNameButtons}>UserName</Button>
               <Button variant='contained' style={{backgroundColor:'orange',color:'black',marginRight:'5px'}} size='small' onClick={showUserBirthdayButtons}>Date Of Birth</Button>
                <Button variant='contained' style={{backgroundColor:'pink',color:'black',marginRight:'5px'}} size='small' onClick={showUserAgeButtons}>Age</Button>
                 <Button variant='contained' style={{backgroundColor:'magenta',color:'black',marginRight:'5px'}} size='small' onClick={showGenderButtons}>gender</Button>
                  <Button variant='contained' style={{backgroundColor:'green',color:'black',marginRight:'5px'}} size='small' onClick={showMarriedStatusButtons}>Married Status</Button>
               <Button variant='contained' style={{backgroundColor:'violet',color:'black',marginRight:'5px'}} size='small' onClick={showEmailButtons}>Email</Button>
               <Button variant='contained' style={{backgroundColor:'purple',color:'black',marginRight:'5px'}} size='small' onClick={showMobileButtons}>Mobile</Button>
               <Button variant='contained' style={{backgroundColor:'red',color:'black',marginRight:'5px'}} size='small' onClick={showSearchFilters}>Search by</Button>
               <Button variant='contained' style={{backgroundColor:'black',color:'white',marginRight:'5px'}} size='small' onClick={closeAllHandler}>Close All</Button>
               
               </p>
               {showButton && <p style={{textAlign:'center'}}>
                 <Button variant='contained' style={{backgroundColor:'lightblue',color:'black',marginRight:'5px'}} size='small' onClick={()=>showAllUsers()}>All</Button>
                  <Button variant='contained' style={{backgroundColor:'lightblue',color:'black',marginRight:'5px'}} size='small' onClick={()=>filterTitleHandler('male','')}>Mr.</Button>
                   <Button variant='contained' style={{backgroundColor:'lightblue',color:'black',marginRight:'5px'}} size='small' onClick={()=>filterTitleHandler('female','unmarried')}>Miss</Button>
                    <Button variant='contained' style={{backgroundColor:'lightblue',color:'black',marginRight:'5px'}} size='small' onClick={()=>filterTitleHandler('female','married')}>Mrs.</Button>
                     <Button variant='contained' style={{backgroundColor:'lightblue',color:'black',marginRight:'5px'}} size='small' onClick={()=>closeAllHandler()}>Close</Button>
               </p>

               }
               {
                showButton5 && <p  style={{textAlign:'center'}}>
                   <Button variant='contained' style={{backgroundColor:'magenta',color:'black',marginRight:'5px'}} size='small' onClick={()=>showAllUsers()}>All</Button>
                    <Button variant='contained' style={{backgroundColor:'magenta',color:'black',marginRight:'5px'}} size='small' onClick={()=>filterGenderHandler('male')}>Male</Button>
                     <Button variant='contained' style={{backgroundColor:'magenta',color:'black',marginRight:'5px'}} size='small'  onClick={()=>filterGenderHandler('female')}>Female</Button>
                      <Button variant='contained' style={{backgroundColor:'magenta',color:'black',marginRight:'5px'}} size='small'  onClick={()=>filterGenderHandler('other')}>Other</Button>
                       <Button variant='contained' style={{backgroundColor:'magenta',color:'black',marginRight:'5px'}} size='small' onClick={()=>closeAllHandler()}>Close</Button>
                </p>
               }
               {showButton6 && <p style={{textAlign:'center'}}>
                <Button variant='contained' style={{backgroundColor:'green',color:'black',marginRight:'5px'}} size='small' onClick={()=>showAllUsers()}>All</Button>
                <Button variant='contained' style={{backgroundColor:'green',color:'black',marginRight:'5px'}} size='small' onClick={()=>filterMarriedStatusHandler('married')}>Married</Button>
                <Button variant='contained' style={{backgroundColor:'green',color:'black',marginRight:'5px'}} size='small' onClick={()=>filterMarriedStatusHandler('unmarried')}>unMarried</Button>
                <Button variant='contained' style={{backgroundColor:'green',color:'black',marginRight:'5px'}} size='small' onClick={()=>closeAllHandler()}>Close</Button>
               </p>

               }
               {
                showButton2 && <div style={{textAlign:"center"}}>
                <form>
                  <TextField variant='outlined' label='Name' value={userName} onChange={(e)=>setUserName(e.target.value)}/>
                  
                  <Button variant='contained' color='error'  size='small' onClick={()=>filterNameHandler(userName)} style={{marginTop: '10px', marginLeft: '10px'}}>Filter</Button>
                </form>
                </div>
               }
               {
                showButton3 && <div style={{textAlign:"center"}}>
                <form>
                  <p style={{fontSize:'16px',display:'inline-block',marginRight:'10px'}}>BirthDate</p>
                           <div style={{display:'inline-block'}}>
                           <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DemoContainer components={['DatePicker']}>
                            <DatePicker id='date' label="Basic date picker" value={selectedDate} onChange={(date)=>setSelectedDate(date)}/>
                            </DemoContainer>
                           </LocalizationProvider>
                  </div>
                  <Button variant='contained' color='error'  size='small' onClick={()=>filterUserBirthdayHandler(selectedDate)} style={{marginTop: '10px', marginLeft: '10px'}}>Filter</Button>
                </form>
                </div>
               }
               {
                showButton4 && <div style={{textAlign:"center"}}>
                <form>
                  <TextField variant='outlined' label='Age' value={age} onChange={(e)=>setAge(e.target.value)}/>
                  
                  <Button variant='contained' color='error'  size='small' onClick={()=>filterAgeHandler(age)} style={{marginTop: '10px', marginLeft: '10px'}}>Filter</Button>
                </form>
                </div>
               }
               {
                showButton7 && <div style={{textAlign:"center"}}>
                <form>
                  <TextField variant='outlined' label='Email' value={email} onChange={(e)=>setEmail(e.target.value)}/>
                  
                  <Button variant='contained' color='error'  size='small' onClick={()=>filterEmailHandler(email)} style={{marginTop: '10px', marginLeft: '10px'}}>Filter</Button>
                </form>
                </div>

               }
               {
                showButton8 && <div style={{textAlign:"center"}}>
                <form>
                  <TextField variant='outlined' label='Mobile' value={mobile} onChange={(e)=>setMobile(e.target.value)}/>
                  
                  <Button variant='contained' color='error'  size='small' onClick={()=>filterMobileHandler(mobile)} style={{marginTop: '10px', marginLeft: '10px'}}>Filter</Button>
                </form>
                </div>
               }
               {
                showButton9 && <p style={{textAlign:'center'}}>
              <Button variant='contained' style={{backgroundColor:'red',color:'white',marginRight:'5px'}} size='small' onClick={showAllUsers2}>All</Button>
              <Button variant='contained' style={{backgroundColor:'red',color:'white',marginRight:'5px'}} size='small' onClick={showUserNameSearch}>UserName</Button>
               <Button variant='contained' style={{backgroundColor:'red',color:'white',marginRight:'5px'}} size='small' onClick={showDateOfBirthSearch}>Date Of Birth</Button>
                <Button variant='contained' style={{backgroundColor:'red',color:'white',marginRight:'5px'}} size='small' onClick={showAgeSearch}>Age</Button>
                 <Button variant='contained' style={{backgroundColor:'red',color:'white',marginRight:'5px'}} size='small' onClick={showGenderSearch}>gender</Button>
                  <Button variant='contained' style={{backgroundColor:'red',color:'white',marginRight:'5px'}} size='small' onClick={showMarriedStatusSearch}>Married Status</Button>
               <Button variant='contained' style={{backgroundColor:'red',color:'white',marginRight:'5px'}} size='small' onClick={showEmailSearch}>Email</Button>
               <Button variant='contained' style={{backgroundColor:'red',color:'white',marginRight:'5px'}} size='small' onClick={showMobileSearch}>Mobile</Button>
               <Button variant='contained' style={{backgroundColor:'red',color:'white',marginRight:'5px'}} size='small' onClick={closeAllHandler2}>Close</Button>
               </p>
               }
               {
                showButton9 && searchButton && <div style={{textAlign:"center"}}>
                <form>
                  <TextField variant='outlined' label='Name' value={userName} onChange={(e)=>setUserName(e.target.value)}/>
                  
                  <Button variant='contained' color='error'  size='small' onClick={()=>searchNameHandler(userName)} style={{marginTop: '10px', marginLeft: '10px'}}>Filter</Button>
                </form>
                </div>
               }
               {
                showButton9 && searchButton2 && <div style={{textAlign:"center"}}>
                <form>
                  <TextField variant='outlined' label='DateOfBirth' value={selectedDate} onChange={(e)=>setSelectedDate(e.target.value)}/>
                  
                  <Button variant='contained' color='error'  size='small' onClick={()=>searchdateOfBirthHandler(selectedDate)} style={{marginTop: '10px', marginLeft: '10px'}}>Filter</Button>
                </form>
                </div>
               }
               {
                showButton9 && searchButton3 && <div style={{textAlign:"center"}}>
                <form>
                  <TextField variant='outlined' label='Age' value={age} onChange={(e)=>setAge(e.target.value)}/>
                  
                  <Button variant='contained' color='error'  size='small' onClick={()=>searchAgeHandler(age)} style={{marginTop: '10px', marginLeft: '10px'}}>Filter</Button>
                </form>
                </div>
               }
               {
                showButton9 && searchButton4 && <div style={{textAlign:"center"}}>
                <form>
                  <TextField variant='outlined' label='Gender' value={gender} onChange={(e)=>setGender(e.target.value)}/>
                  
                  <Button variant='contained' color='error'  size='small' onClick={()=>searchGenderHandler(gender)} style={{marginTop: '10px', marginLeft: '10px'}}>Filter</Button>
                </form>
                </div>
               }
                {
                showButton9 && searchButton5 && <div style={{textAlign:"center"}}>
                <form>
                  <TextField variant='outlined' label='Married Status' value={status} onChange={(e)=>setStatus(e.target.value)}/>
                  
                  <Button variant='contained' color='error'  size='small' onClick={()=>searchMarriedStatusHandler(status)} style={{marginTop: '10px', marginLeft: '10px'}}>Filter</Button>
                </form>
                </div>
               }
                {
                showButton9 && searchButton6 && <div style={{textAlign:"center"}}>
                <form>
                  <TextField variant='outlined' label='Email' value={email} onChange={(e)=>setEmail(e.target.value)}/>
                  
                  <Button variant='contained' color='error'  size='small' onClick={()=>searchEmailHandler(email)} style={{marginTop: '10px', marginLeft: '10px'}}>Filter</Button>
                </form>
                </div>
               }
               {
                showButton9 && searchButton7 && <div style={{textAlign:"center"}}>
                <form>
                  <TextField variant='outlined' label='Mobile' value={mobile} onChange={(e)=>setMobile(e.target.value)}/>
                  
                  <Button variant='contained' color='error'  size='small' onClick={()=>searchMobileHandler(mobile)} style={{marginTop: '10px', marginLeft: '10px'}}>Filter</Button>
                </form>
                </div>
               }
            <ul>
              {totalUsers==0 && 
              <div style={{textAlign:'center'}}>
              <h2>No Users Found !</h2>
              <h4 style={{marginLeft:'250px'}}>Add some</h4>
              <Button variant='contained' color='success' size='small' onClick={addUserHandler}>Add User</Button>
              </div>
              }
              {totalUsers!=0 && allUsers}
            </ul>
             {totalUsers!=0 && <p style={{textAlign:'right'}}>
              <Button variant='contained' color='primary' size='small' style={{marginRight:'5px'}} onClick={showBirthdayHandler}>Show Birthday's</Button>
              <Button variant='contained' color='success' size='small' style={{marginRight:'5px'}} onClick={addUserHandler}>Add User</Button>
              <Button variant='contained' color='error' size='small' onClick={openDeleteAllModal} >Delete All</Button>
              </p>}
          </Typography>
        </Box>
      </Modal>
       </>
    )
}

export default Users