import { filter_by_gender } from "../Users/UsersAction";
import axios from 'axios';

const filterByGender=(gender)=>{
    
    return(dispatch)=>{
        var loadedUsers=[]
        axios.get(`http://localhost:3001/Users`)
        .then((res)=>{
            return res.data
        }).then((data)=>{
            for(let i in data){

                    if(data[i].gender==gender){
                        loadedUsers.push(data[i])
                    }
                
                  
                dispatch(filter_by_gender(loadedUsers))
            }
        })
    }
}

export default filterByGender;