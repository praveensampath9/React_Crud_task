const DeleteModal = ({ show, setShow, confirmDelete }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center">
      <div className="bg-white p-6 rounded-xl shadow-md w-80 text-center">
        <h2 className="text-lg font-semibold mb-4">Are you sure?</h2>
        <p className="mb-4">This action cannot be undone.</p>

        <div className="flex justify-center gap-3">
          <button
            className="bg-gray-400 text-white px-4 py-2 rounded-md"
            onClick={() => setShow(false)}
          >
            Cancel
          </button>
          <button
            className="bg-red-600 text-white px-4 py-2 rounded-md"
            onClick={confirmDelete}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
