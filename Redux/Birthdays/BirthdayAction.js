import { GET_BIRTHDAY,CLEAR_ALL_LISTS,UPDATE_BIRTHDAY_WISHES,REMOVE_USER_BIRTHDAY } from "./BirthdayActionTypes";


export const get_birthday=(data)=>{
    return{
        type:GET_BIRTHDAY,
        payload:data
    }
}

export const clear_all_lists=()=>{
    return{
        type:CLEAR_ALL_LISTS
    }
}

export const update_birthday_wishes=(data)=>{
    return{
        type:UPDATE_BIRTHDAY_WISHES,
        payload:data
    }
}

export const remove_user_birthday=(data)=>{
    return{
        type:REMOVE_USER_BIRTHDAY,
        payload:data
    }
}