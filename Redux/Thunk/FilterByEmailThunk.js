import { filter_by_email } from "../Users/UsersAction";
import axios from 'axios';

const filterByEmail=(email)=>{
    
    return(dispatch)=>{
        var loadedUsers=[]
        axios.get(`http://localhost:3001/Users`)
        .then((res)=>{
            return res.data
        }).then((data)=>{
            for(let i in data){
              if(data[i].email==email){
                loadedUsers.push(data[i]);
              }
            }
            dispatch(filter_by_email(loadedUsers));
        })
    }
}

export default filterByEmail;