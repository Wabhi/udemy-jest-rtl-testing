import { useState } from 'react';
import ProductList from './components/products/ProductList';
import UserFrom from './components/users/UserForm';
import UserList from './components/users/UserList';

export default function App() {
  const [users,setUsers] = useState([])

  const onAddUser = (user)=>{
    setUsers([...users,user])
  }
  return (
    <div>
      <ProductList />
      <UserFrom onAddUser={onAddUser}/>
      <hr/>
      <UserList users={users}/>

    </div>
  );
}
