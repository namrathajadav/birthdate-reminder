import { filter_by_status } from "../Users/UsersAction";
import axios from 'axios';

const filterByStatus=(status)=>{
    
    return(dispatch)=>{
        var loadedUsers=[]
        axios.get(`http://localhost:3001/Users`)
        .then((res)=>{
            return res.data
        }).then((data)=>{
            for(let i in data){

                    if(data[i].marriedStatus==status){
                        loadedUsers.push(data[i])
                    }
                
                    // console.log(loadedUsers);
                dispatch(filter_by_status(loadedUsers))
            }
        })
    }
}

export default filterByStatus;