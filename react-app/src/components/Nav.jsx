import { useState } from "react";
import CreateModal from "./CreateModal";

const Nav = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="w-full bg-gray-900 text-white py-4 px-6 flex justify-between items-center shadow-md fixed top-0 left-0 z-50">
        <h1 className="text-xl font-semibold">User Management App</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-md font-medium"
        >
          Create
        </button>
      </div>

      <CreateModal show={showModal} setShow={setShowModal} />
    </>
  );
};

export default Nav;
