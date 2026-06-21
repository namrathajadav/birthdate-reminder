import { remove_user_birthday } from "../Birthdays/BirthdayAction";
import axios from "axios";

const removeUserBirthday=(id)=>{
    return(dispatch)=>{
        axios.delete(`http://localhost:3001/Birthdays/${id}`)
        .then((res)=>{
           if(res.status==200){
            dispatch(remove_user_birthday(res.data));
           }
        })
    }
}

export default removeUserBirthday;
