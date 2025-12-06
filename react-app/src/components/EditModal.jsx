import { useState, useContext, useEffect } from "react";
import { UserInterface } from "../Usecontext/UserInterface";

const EditModal = ({ show, setShow, user }) => {
  const { editUser } = useContext(UserInterface);
  const [form, setForm] = useState({});

  useEffect(() => {
    if (user) {
      setForm({ ...user });
    }
  }, [user]);

  if (!show) return null;

  const handleInputChange = (path, value) => {
    if (path.includes(".")) {
      const [parent, child] = path.split(".");
      setForm((prev) => ({
        ...prev,
        [parent]: { ...prev[parent], [child]: value },
      }));
    } else {
      setForm((prev) => ({ ...prev, [path]: value }));
    }
  };

  const handleSave = () => {
    editUser(form);
    setShow(false);
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center">
      <div className="bg-white p-6 rounded-xl w-96 shadow-lg">
        <h2 className="text-xl font-semibold mb-4 text-center">
          Edit User Information
        </h2>

        <label>Name</label>
        <input
          value={form.name}
          onChange={(e) => handleInputChange("name", e.target.value)}
          className="w-full border px-3 py-2 rounded-md mb-2"
        />

        <label>Email</label>
        <input
          value={form.email}
          onChange={(e) => handleInputChange("email", e.target.value)}
          className="w-full border px-3 py-2 rounded-md mb-2"
        />

        <label>Phone</label>
        <input
          value={form.phone}
          onChange={(e) => handleInputChange("phone", e.target.value)}
          className="w-full border px-3 py-2 rounded-md mb-2"
        />

        <label>Street</label>
        <input
          value={form.address?.street || ""}
          onChange={(e) => handleInputChange("address.street", e.target.value)}
          className="w-full border px-3 py-2 rounded-md mb-2"
        />

        <label>City</label>
        <input
          value={form.address?.city || ""}
          onChange={(e) => handleInputChange("address.city", e.target.value)}
          className="w-full border px-3 py-2 rounded-md mb-2"
        />

        <label>Zip</label>
        <input
          value={form.address?.zipcode || ""}
          onChange={(e) => handleInputChange("address.zipcode", e.target.value)}
          className="w-full border px-3 py-2 rounded-md mb-2"
        />

        <label>Company</label>
        <input
          value={form.company?.name || ""}
          onChange={(e) => handleInputChange("company.name", e.target.value)}
          className="w-full border px-3 py-2 rounded-md mb-4"
        />

        <div className="flex justify-end gap-3">
          <button
            onClick={() => setShow(false)}
            className="bg-gray-400 text-white px-4 py-2 rounded-md"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="bg-blue-600 text-white px-4 py-2 rounded-md"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditModal;
