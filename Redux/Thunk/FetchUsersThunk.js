import { fetch_users } from "../Users/UsersAction";
import axios from "axios";


const fetchUsers=()=>{
    return(dispatch)=>{
        axios.get(`http://localhost:3001/Users`)
        .then((res)=>{
           return res.data
        }).then((data)=>{
            dispatch(fetch_users(data));
        })
    }
}

export default fetchUsers;