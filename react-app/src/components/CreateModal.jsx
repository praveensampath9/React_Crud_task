import { useContext, useState, useEffect } from "react";
import { UserInterface } from "../Usecontext/UserInterface";
import { ToastContainer, toast } from "react-toastify";

const initialForm = {
  id: "",
  name: "",
  username: "",
  email: "",
  phone: "",
  website: "",
  address: { street: "", suite: "", city: "", zipcode: "" },
  company: { name: "" },
};

const CreateModal = ({ show, setShow }) => {
  const { addUser } = useContext(UserInterface);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!show) {
      setForm(initialForm);
      setError("");
    }
  }, [show]);

  if (!show) return null;

  const handleChange = (path, value) => {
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
    if (!form.name.trim()) {
      setError("Name is required.");

      return;
    }
    if (!form.email.trim()) {
      setError("Email is required.");
      return;
    }

    if (form.id && isNaN(Number(form.id))) {
      setError("ID must be a number.");
      return;
    }

    addUser(form);
    toast.info("User Updated Successfully!");

    setShow(false);
    setForm(initialForm);
    setError("");
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-md w-[380px] shadow-lg">
        <h2 className="text-xl font-semibold mb-3">Create New User</h2>

        {error && <div style={{ color: "red", marginBottom: 8 }}>{error}</div>}

        <label>ID </label>
        <input
          value={form.id}
          onChange={(e) => handleChange("id", e.target.value)}
          className="w-full border px-3 py-2 rounded-md mb-2"
          placeholder="Enter numeric id"
        />

        <label>Name </label>
        <input
          value={form.name}
          onChange={(e) => handleChange("name", e.target.value)}
          className="w-full border px-3 py-2 rounded-md mb-2"
          placeholder="Full name"
        />

        <label>Username</label>
        <input
          value={form.username}
          onChange={(e) => handleChange("username", e.target.value)}
          className="w-full border px-3 py-2 rounded-md mb-2"
          placeholder="username "
        />

        <label>Email </label>
        <input
          value={form.email}
          onChange={(e) => handleChange("email", e.target.value)}
          className="w-full border px-3 py-2 rounded-md mb-2"
          placeholder="email@example.com"
        />

        <label>Phone</label>
        <input
          value={form.phone}
          onChange={(e) => handleChange("phone", e.target.value)}
          className="w-full border px-3 py-2 rounded-md mb-2"
          placeholder="phone"
        />

        <label>City</label>
        <input
          value={form.address.city}
          onChange={(e) => handleChange("address.city", e.target.value)}
          className="w-full border px-3 py-2 rounded-md mb-2"
          placeholder="city"
        />

        <label>Company</label>
        <input
          value={form.company.name}
          onChange={(e) => handleChange("company.name", e.target.value)}
          className="w-full border px-3 py-2 rounded-md mb-3"
          placeholder="company name"
        />

        <div className="flex justify-end gap-2">
          <button
            onClick={() => {
              setShow(false);
              setError("");
            }}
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

export default CreateModal;
