import { delete_all_users } from "../Users/UsersAction";
import axios from "axios";


const deleteAllUsers=(users)=>{
    return(dispatch)=>{
       for(let i in users){
         axios.delete(`http://localhost:3001/Users/${users[i].id}`)
         .then((res)=>{
            if(res.status==200){
                dispatch(delete_all_users())
            }
         })
       }

    }
}

export default deleteAllUsers;