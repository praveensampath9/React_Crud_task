import { useContext, useState } from "react";
import { UserInterface } from "../Usecontext/UserInterface";
import EditModal from "./EditModal";
import DeleteModal from "./DeleteModal";

const UserCard = ({ user }) => {
  const { toggleLike, deleteUser } = useContext(UserInterface);
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  return (
    <>
      <div className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center text-center">
        <img
          src={`https://api.dicebear.com/9.x/adventurer/svg?seed=${user.username}`}
          alt={user.name}
          className="w-20 h-20 rounded-full mb-3"
        />

        <h3 className="text-lg font-semibold">{user.name}</h3>
        <p>{user.username}</p>
        <p>{user.email}</p>
        <p>{user.phone}</p>
        <p>{user.address.city}</p>
        <p>{user.company.name}</p>

        <div className="flex gap-2 mt-3">
          <button
            className="px-3 py-1 bg-blue-600 text-white rounded-md"
            onClick={() => setShowEdit(true)}
          >
            Edit
          </button>

          <button
            className="px-3 py-1 bg-red-600 text-white rounded-md"
            onClick={() => setShowDelete(true)}
          >
            Delete
          </button>

          <button
            className="px-3 py-1 rounded-md text-2xl"
            onClick={() => toggleLike(user.id)}
          >
            {user.liked ? (
              <span className="text-red-600">❤️</span>
            ) : (
              <span className="text-gray-500">🤍</span>
            )}
          </button>
        </div>
      </div>

      {/* Edit Modal */}
      <EditModal show={showEdit} setShow={setShowEdit} user={user} />

      {/* Delete Confirmation Modal */}
      <DeleteModal
        show={showDelete}
        setShow={setShowDelete}
        confirmDelete={() => deleteUser(user.id)}
      />
    </>
  );
};

export default UserCard;
