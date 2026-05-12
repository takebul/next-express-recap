import { use } from "react";

const Users = ({ usersPromise }) => {
  const users = use(usersPromise);
  console.log(users);
  return (
    <div>
      <h2>Users: {users.length} </h2>
      <div className="w-10/12 mx-auto my-20 grid grid-cols-3 gap-4">
        {users.map((user) => (
          <div key={user.id} className="border p-4 rounded-md shadow-md">
            <h2>{user.name} </h2>
            <p>{user.email} </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Users;
