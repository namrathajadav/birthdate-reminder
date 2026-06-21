import { delete_user } from "../Users/UsersAction";
import axios from "axios";


const deleteUser=(id)=>{
    return(dispatch)=>{
        axios.delete(`http://localhost:3001/Users/${id}`)
        .then((res)=>{
           if(res.status==200){
            dispatch(delete_user(res.data));
           }
        })
    }
}

export default deleteUser;