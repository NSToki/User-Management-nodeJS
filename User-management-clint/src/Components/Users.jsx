import React, { useState } from 'react';
import { use } from 'react';
const Users = ({userPromise}) => {
    const Initialusers = use(userPromise);
    const [users,setUsers ] = useState(Initialusers)
    console.log(users);

    const handleAddUser = e =>{
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const user = {name,email}
        console.log(user)

        //create user in server
        fetch('http://localhost:3000/users',{
            method:'POST',
            headers:{
                "content-type" : "application/json",
            },
            body:JSON.stringify(user)
        })
        .then(res=> res.json())
        .then(data =>{
            console.log('data after post',data);
            const newUsers = [...users, data]
            setUsers(newUsers);
            e.target.reset();
        })
    }
    return (
        <div>
            <form onSubmit={handleAddUser}>
                <input placeholder='Enter Your Name' type="text" name="name" id="" /><br />
                <input placeholder='Enter Your Email' type="email" name="email" id="" /><br />
                <input placeholder='Enter Your Email' type="submit" name="" id="" /><br />
                
            </form>
            <div>
                {
                users.map(user => <p key={user.id}>{user.name} {user.email}</p>)
            }
            </div>
        </div>
    );
};

export default Users;