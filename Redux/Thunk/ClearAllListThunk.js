import { clear_all_lists } from "../Birthdays/BirthdayAction";
import axios from "axios";


const clearAllLists=()=>{
    return(dispatch)=>{
        
        axios.get(`http://localhost:3001/Birthdays`)
        .then((res)=>{
            return res.data
        }).then((data)=>{
           for(let i in data){
            axios.delete(`http://localhost:3001/Birthdays/${data[i].id}`)
            .then((res)=>{
                
            })
           }
        })

       
        dispatch(clear_all_lists());
    }
}

export default clearAllLists;