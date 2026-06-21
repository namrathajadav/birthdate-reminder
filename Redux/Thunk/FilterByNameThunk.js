import { filter_by_name } from "../Users/UsersAction";
import axios from 'axios';

const filterByName=(name)=>{
    
    return(dispatch)=>{
        var loadedUsers=[]
        axios.get(`http://localhost:3001/Users`)
        .then((res)=>{
            return res.data
        }).then((data)=>{
            for(let i in data){

                    if(data[i].name==name){
                        loadedUsers.push(data[i])
                    }
                
                    // console.log(loadedUsers);
                dispatch(filter_by_name(loadedUsers))
            }
        })
    }
}

export default filterByName;