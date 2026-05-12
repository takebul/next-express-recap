import Users from "@/components/Users";
import { Suspense } from "react";

const getUsers = async () => {
  const res = await fetch("http://localhost:8000/users");
  return res.json();
};

const NewUsers = () => {
  const usersPromise = getUsers();

  return (
    <div>
      <Suspense fallback={<h2>Loading...</h2>}>
        <Users usersPromise={usersPromise} />
      </Suspense>
    </div>
  );
};

export default NewUsers;
