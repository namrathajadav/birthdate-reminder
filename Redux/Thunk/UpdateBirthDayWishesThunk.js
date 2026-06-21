import { update_birthday_wishes } from "../Birthdays/BirthdayAction";
import axios from "axios";


const updateBirthdayWishes=(data)=>{
    return(dispatch)=>{
        axios.put(`http://localhost:3001/Birthdays/${data.id}`,data)
        .then((res)=>{
           if(res.status==200){
            //   console.log(res.data)
             update_birthday_wishes(res.data);
           }
        })
    }
}


export default updateBirthdayWishes;