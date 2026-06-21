import { filter_by_mobile } from "../Users/UsersAction";
import axios from 'axios';

const filterByMobile=(mobile)=>{
    
    return(dispatch)=>{
        var loadedUsers=[]
        axios.get(`http://localhost:3001/Users`)
        .then((res)=>{
            return res.data
        }).then((data)=>{
            for(let i in data){
              if(data[i].mobile==mobile){
                loadedUsers.push(data[i]);
              }
            }
            dispatch(filter_by_mobile(loadedUsers));
        })
    }
}

export default filterByMobile;