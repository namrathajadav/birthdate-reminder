import logo from './logo.svg';
import './App.css';
import {Routes,Route} from 'react-router-dom'
import Users from './Users/Users';
import AddUsers from './Users/AddUsers';
import EditUser from './Users/EditUser';
import UserBirthdays from './Birthdays/UserBirthdays';

function App() {
  return (
    <div className="App">
      <header className="App-header">
         <Routes>
          <Route path='/users' element={<Users/>}/>
          <Route path='/addUsers' element={<AddUsers/>}/>
          <Route path='/editUser' element={<EditUser/>}/>
          <Route path='/birthdays' element={<UserBirthdays/>}/>
         </Routes>
      </header>
    </div>
  );
}

export default App;
