import { get_birthday,clear_all_lists } from "../Birthdays/BirthdayAction";
import axios from "axios";


const getBirthday=()=>{
    return(dispatch)=>{

        axios.get(`http://localhost:3001/Birthdays`)
        .then((res)=>{
            if(res.status==200){
                dispatch(get_birthday(res.data));
            }
        })
    }
}

export default getBirthday;