import { filter_by_age } from "../Users/UsersAction";
import axios from 'axios';

const filterByAge=(age)=>{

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
    
    return(dispatch)=>{
        var loadedUsers=[]
        axios.get(`http://localhost:3001/Users`)
        .then((res)=>{
            return res.data
        }).then((data)=>{
            for(let i in data){
               var [bdate,bmonth,byear]=data[i].birthdate.split('-');
               var todayDate=getTodayDate();
               var [tdate,tmonth,tyear]=todayDate.split('-');
               var userAge=Number(tyear)-Number(byear);
               if(userAge==age){
                loadedUsers.push(data[i]);
               }
            }
            dispatch(filter_by_age(loadedUsers));
        })
    }
}

export default filterByAge;