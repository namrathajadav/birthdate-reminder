import { update_user } from "../Users/UsersAction";
import axios from "axios";


const updateUser=(data)=>{
    return(dispatch)=>{
        axios.put(`http://localhost:3001/Users/${data.id}`,data)
        .then((res)=>{
            if(res.status==200){
                dispatch(update_user(res.data));
            }
        })
    }
}

export default updateUser;