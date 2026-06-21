import { ADD_BIRTHDAY,GET_BIRTHDAY,CLEAR_ALL_LISTS,UPDATE_BIRTHDAY_WISHES,REMOVE_USER_BIRTHDAY } from "./BirthdayActionTypes";

const initialState={
    birthdays:[]
}

const BirthdayReducer=(state={initialState},action)=>{
    switch(action.type){
        case GET_BIRTHDAY:{
            return{
                ...state,
                birthdays:action.payload
            }
        }
        case CLEAR_ALL_LISTS:{
            return{
                ...state,
                birthdays:[]
            }
        }
        case UPDATE_BIRTHDAY_WISHES:{
             const updatedData=state.birthdays.filter((b)=>b.id != action.payload.id);
             return console.log(updatedData);
        }
        case REMOVE_USER_BIRTHDAY:{
            const remainingList=state.birthdays.filter((list)=>list.id!=action.payload.id);
            return{
                ...state,
                birthday:remainingList
            }
        }

        default:return state
    }
}

export default BirthdayReducer;