import { FETCH_USERS,ADD_USERS,GET_USER,UPDATE_USER,DELETE_USER,DELETE_ALL_USERS, FILTER_BY_STATUS } from "./UsersActionTypes";
import { FILTER_BY_TITLE,FILTER_BY_GENDER,FILTER_BY_NAME, FILTER_BY_BIRTHDATE,FILTER_BY_AGE,FILTER_BY_EMAIL,FILTER_BY_MOBILE} from "./UsersActionTypes";

export const fetch_users=(data)=>{
    return{
        type:FETCH_USERS,
        payload:data
    }
}

export const add_users=(data)=>{
    return{
        type:ADD_USERS,
        payload:data
    }
}

export const get_user=(data)=>{
    return{
        type:GET_USER,
        payload:data
    }
}

export const update_user=(data)=>{
    return{
        type:UPDATE_USER,
        payload:data
    }
}

export const delete_user=(data)=>{
    return{
        type:DELETE_USER,
        payload:data
    }
}

export const delete_all_users=()=>{
    return{
        type:DELETE_ALL_USERS
    }
}

export const filter_by_title=(data)=>{
    return{
        type:FILTER_BY_TITLE,
        payload:data
    }
}

export const filter_by_gender=(data)=>{
    return{
        type:FILTER_BY_GENDER,
        payload:data
    }
}
export const filter_by_status=(data)=>{
    return{
        type:FILTER_BY_STATUS,
        payload:data
    }
}

export const filter_by_name=(data)=>{
    return{
        type:FILTER_BY_NAME,
        payload:data
    }
}

export const filter_by_birthdate=(data)=>{
    return{
        type:FILTER_BY_BIRTHDATE,
        payload:data
    }
}

export const filter_by_age=(data)=>{
    return{
        type:FILTER_BY_AGE,
        payload:data
    }
}

export const filter_by_email=(data)=>{
    return{
        type:FILTER_BY_EMAIL,
        payload:data
    }
}

export const filter_by_mobile=(data)=>{
    return{
        type:FILTER_BY_MOBILE,
        payload:data
    }
}

