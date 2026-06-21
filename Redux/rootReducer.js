import { combineReducers } from "redux";
import UsersReducer from "./Users/UsersReducer";
import BirthdayReducer from "./Birthdays/BirthdayReducer";


const rootReducer=combineReducers({
    Users:UsersReducer,
    Birthday:BirthdayReducer
})


export default rootReducer;