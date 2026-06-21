import { add_users } from "../Users/UsersAction";
import axios from "axios";


const addUsers=(user)=>{
    return(dispatch)=>{
        

         axios.post(`http://localhost:3001/Users`,user)
             .then((res)=>{
              if(res.status==201){
                dispatch(add_users(res.data))
              }
         })
    
   }

}

export default addUsers;