import { filter_by_birthdate } from "../Users/UsersAction";
import axios from 'axios';

const filterByBirthdate=(date)=>{

   
    
    return(dispatch)=>{
        var loadedUsers=[]
        axios.get(`http://localhost:3001/Users`)
        .then((res)=>{
            return res.data
        }).then((data)=>{
            for(let i in data){

                    if(data[i].birthdate==date){
                        loadedUsers.push(data[i])
                    }
                
                
                dispatch(filter_by_birthdate(loadedUsers))
            }
        })
    }
}

export default filterByBirthdate;