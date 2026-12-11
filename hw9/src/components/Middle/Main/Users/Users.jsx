import React from 'react';

const Users = ({users}) => {

    return (
        <div className="users datatable">
            <div className="caption">User</div>
            <table>
                <thead>
                <tr>
                    <th>Id</th>
                    <th>Login</th>
                    <th>Name</th>
                </tr>
                </thead>
                <tbody>
                {
                    users.length === 0
                        ?
                        <>
                            <tr className="noData">
                                <td colSpan="3">
                                    No data
                                </td>
                            </tr>
                        </>
                        :
                        <>
                            {users.map((user) =>
                                <React.Fragment key={user.id}>
                                    <tr>
                                        <td className="id">{user.id}</td>
                                        <td className="login">{user.login}</td>
                                        <td className="name">{user.name}</td>
                                    </tr>
                                </React.Fragment>
                            )}
                        </>
                }
                </tbody>
            </table>
        </div>
    )
        ;
};

export default Users;
