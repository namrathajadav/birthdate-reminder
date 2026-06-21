import { FETCH_USERS,ADD_USERS,GET_USER,DELETE_USER ,DELETE_ALL_USERS} from "./UsersActionTypes";
import { FILTER_BY_TITLE, FILTER_BY_GENDER,FILTER_BY_STATUS,FILTER_BY_NAME,FILTER_BY_BIRTHDATE,FILTER_BY_AGE,FILTER_BY_EMAIL,FILTER_BY_MOBILE} from "./UsersActionTypes";

const initialState={
    users:[],
    user:{}
}

const UsersReducer=(state={initialState},action)=>{
    
    switch(action.type){
        case FETCH_USERS:{
            return{
                ...state,
                users:action.payload
            }
        }
        case ADD_USERS:{
           if(state.users==[]){
             var loadedUsers=[];
             loadedUsers.push(action.payload);
             return{
                ...state,
                users:loadedUsers
             }
           }
           else{
            return{
                ...state,
                users:[...state.users,action.payload]
            }
           }
        }
        case GET_USER:{
            return{
                ...state,
                user:action.payload
            }
        }
        case DELETE_USER:{
           var remainingUsers=state.users.filter((user)=>{
            return user.id != action.payload.id
           });
           return{
            ...state,
            users:[...remainingUsers]
           }
        }
        case DELETE_ALL_USERS:{
            return{
                ...state,
                users:[]
            }
        }
        case FILTER_BY_TITLE:{
            return{
                ...state,
                users:action.payload
            }
        }
        case FILTER_BY_GENDER:{
            return{
                ...state,
                users:action.payload
            }
        }
         case FILTER_BY_STATUS:{
            return{
                ...state,
                users:action.payload
            }
        }
        case FILTER_BY_NAME:{
            return{
                ...state,
                users:action.payload
            }
        }
         case FILTER_BY_BIRTHDATE:{
            return{
                ...state,
                users:action.payload
            }
        }
        case FILTER_BY_AGE:{
            return{
                ...state,
                users:action.payload
            }
        }
        case FILTER_BY_EMAIL:{
            return{
                ...state,
                users:action.payload
            }
        }
        case FILTER_BY_MOBILE:{
            return{
                ...state,
                users:action.payload
            }
        }
        default:return state
    }
}


export default UsersReducer;
