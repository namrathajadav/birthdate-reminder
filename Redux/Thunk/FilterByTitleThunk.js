import { filter_by_title } from "../Users/UsersAction";
import axios from 'axios';

const filterByTitle=(gender,status)=>{
    
    return(dispatch)=>{
        var loadedUsers=[]
        axios.get(`http://localhost:3001/Users`)
        .then((res)=>{
            return res.data
        }).then((data)=>{
            for(let i in data){

                    if(data[i].gender==gender && status==''){
                        loadedUsers.push(data[i])
                    }else if(status!='' && data[i].gender==gender && data[i].marriedStatus==status){
                        loadedUsers.push(data[i]);
                    }
                
                dispatch(filter_by_title(loadedUsers))
            }
        })
    }
}

export default filterByTitle;