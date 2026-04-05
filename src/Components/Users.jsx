import React, { use, useState } from 'react';

const Users = ({ userpromise }) => {
    const initaleduser = use(userpromise);
    const [user, setUser] = useState(initaleduser);

    const handleAdduser = e => {
        e.preventDefault();

        const name = e.target.name.value;
        const email = e.target.email.value;

        const newUser = { name, email };
        console.log(newUser); // ✅ correct log

        fetch('http://localhost:3000/users', {
            method: 'POST',
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(newUser) // ✅ FIX
        })
            .then(res => res.json())
            .then(data => {
                console.log(data);

                const newUsers = [...user, data]; // ✅ add new user

                setUser(newUsers);

                e.target.reset(); // ✅ clear form
            })
    }

    return (
        <div>
            <form onSubmit={handleAdduser}>
                <input name='name' type="text" />
                <input name='email' type="email" />
                <input type="submit" value="Add User" />
            </form>

            <div>
                {
                    user.map(u => (
                        <p key={u.id}>
                            {u.name}: {u.email}
                        </p>
                    ))
                }
            </div>
        </div>
    );
};

export default Users;