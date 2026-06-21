import { get_user } from "../Users/UsersAction";
import axios from "axios";


const getUser=(id)=>{
    return(dispatch)=>{

        axios.get(`http://localhost:3001/Users/${id}`)
        .then((res)=>{
            if(res.status==200){
                dispatch(get_user(res.data))
            }
        })

    }
}

export default getUser;