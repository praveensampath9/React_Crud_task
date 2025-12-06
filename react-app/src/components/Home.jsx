import { useContext } from "react";
import { UserInterface } from "../Usecontext/UserInterface";
import UserCard from "../components/UserCard";
import Loader from "../components/Loader";

const Home = () => {
  const { users, loading } = useContext(UserInterface);

  if (loading) return <Loader />;

  return (
    <div
      className="grid gap-6 p-6 
  grid-cols-1 
  sm:grid-cols-2 
  md:grid-cols-3 
  lg:grid-cols-4 
  xl:grid-cols-5"
    >
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
};

export default Home;
