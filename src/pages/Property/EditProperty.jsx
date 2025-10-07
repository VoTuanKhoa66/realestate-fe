import { useState, useEffect } from "react";
import {
  updateProperty,
  getPropertyById,
} from "../../services/propertyService";
import { useNavigate, useParams } from "react-router-dom";

function EditProperty() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState(0);
  const [area, setArea] = useState(0);
  const [address, setAddress] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    getPropertyById(id).then((res) => {
      setTitle(res.title);
      setPrice(res.price);
      setArea(res.area);
      setAddress(res.address);
      setDescription(res.description);
    });
  }, [id]);

  function EditProperty(id) {
    const data = { title, price, area, address, description };
    updateProperty(id, data).then(() => {
      alert("Update property successfully!");
      navigate("/", { replace: true });
    });
  }
  return (
    <div className="p-6">
      <h1 className="pb-4 font-bold text-2xl flex justify-center">
        Edit Property
      </h1>
      <div className="flex flex-col w-full">
        <div className="w-auto flex flex-col">
          <div className="relative mb-6">
            <label className="flex items-center mb-2 text-gray-600 text-sm font-medium">
              Title
              <svg
                width="7"
                height="7"
                className="ml-1"
                viewBox="0 0 7 7"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3.11222 6.04545L3.20668 3.94744L1.43679 5.08594L0.894886 4.14134L2.77415 3.18182L0.894886 2.2223L1.43679 1.2777L3.20668 2.41619L3.11222 0.318182H4.19105L4.09659 2.41619L5.86648 1.2777L6.40838 2.2223L4.52912 3.18182L6.40838 4.14134L5.86648 5.08594L4.09659 3.94744L4.19105 6.04545H3.11222Z"
                  fill="#EF4444"
                />
              </svg>
            </label>
            <input
              value={title}
              type="text"
              className="block w-full h-11 px-5 py-2.5 leading-7 text-base font-normal shadow-xs text-gray-900 bg-transparent border border-gray-300 rounded-lg placeholder-gray-400 focus:outline-none "
              placeholder="Title"
              onChange={(e) => setTitle(e.target.value)}
              required=""
            />
          </div>
          <div className="relative mb-6">
            <label className="flex items-center mb-2 text-gray-600 text-sm font-medium">
              Price
              <svg
                width="7"
                height="7"
                className="ml-1"
                viewBox="0 0 7 7"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3.11222 6.04545L3.20668 3.94744L1.43679 5.08594L0.894886 4.14134L2.77415 3.18182L0.894886 2.2223L1.43679 1.2777L3.20668 2.41619L3.11222 0.318182H4.19105L4.09659 2.41619L5.86648 1.2777L6.40838 2.2223L4.52912 3.18182L6.40838 4.14134L5.86648 5.08594L4.09659 3.94744L4.19105 6.04545H3.11222Z"
                  fill="#EF4444"
                />
              </svg>
            </label>
            <input
              value={price}
              type="number"
              className="block w-full h-11 px-5 py-2.5 leading-7 text-base font-normal shadow-xs text-gray-900 bg-transparent border border-gray-300 rounded-lg placeholder-gray-400 focus:outline-none "
              placeholder="Price"
              onChange={(e) => setPrice(e.target.value)}
              required=""
            />
          </div>
          <div className="relative mb-6">
            <label className="flex items-center mb-2 text-gray-600 text-sm font-medium">
              Area
              <svg
                width="7"
                height="7"
                className="ml-1"
                viewBox="0 0 7 7"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3.11222 6.04545L3.20668 3.94744L1.43679 5.08594L0.894886 4.14134L2.77415 3.18182L0.894886 2.2223L1.43679 1.2777L3.20668 2.41619L3.11222 0.318182H4.19105L4.09659 2.41619L5.86648 1.2777L6.40838 2.2223L4.52912 3.18182L6.40838 4.14134L5.86648 5.08594L4.09659 3.94744L4.19105 6.04545H3.11222Z"
                  fill="#EF4444"
                />
              </svg>
            </label>
            <input
              value={area}
              type="number"
              className="block w-full h-11 px-5 py-2.5 leading-7 text-base font-normal shadow-xs text-gray-900 bg-transparent border border-gray-300 rounded-lg placeholder-gray-400 focus:outline-none "
              placeholder="Area"
              onChange={(e) => setArea(e.target.value)}
              required=""
            />
          </div>
          <div className="relative mb-6">
            <label className="flex items-center mb-2 text-gray-600 text-sm font-medium">
              Address
              <svg
                width="7"
                height="7"
                className="ml-1"
                viewBox="0 0 7 7"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3.11222 6.04545L3.20668 3.94744L1.43679 5.08594L0.894886 4.14134L2.77415 3.18182L0.894886 2.2223L1.43679 1.2777L3.20668 2.41619L3.11222 0.318182H4.19105L4.09659 2.41619L5.86648 1.2777L6.40838 2.2223L4.52912 3.18182L6.40838 4.14134L5.86648 5.08594L4.09659 3.94744L4.19105 6.04545H3.11222Z"
                  fill="#EF4444"
                />
              </svg>
            </label>
            <input
              value={address}
              type="text"
              className="block w-full h-11 px-5 py-2.5 leading-7 text-base font-normal shadow-xs text-gray-900 bg-transparent border border-gray-300 rounded-lg placeholder-gray-400 focus:outline-none "
              placeholder="Address"
              onChange={(e) => setAddress(e.target.value)}
              required=""
            />
          </div>
          <div className="relative mb-6">
            <label className="flex  items-center mb-2 text-gray-600 text-sm font-medium">
              Description
            </label>
            <div className="flex">
              <div className="relative w-full">
                <textarea
                  value={description}
                  className="block w-full h-40 px-4 py-2.5 text-base leading-7 font-normal shadow-xs text-gray-900 bg-transparent border border-gray-300 rounded-lg placeholder-gray-400 focus:outline-none resize-none"
                  placeholder="Description..."
                  onChange={(e) => setDescription(e.target.value)}
                ></textarea>
              </div>
            </div>
          </div>
          <button
            type="submit"
            onClick={() => EditProperty(id)}
            className="bg-teal-600 p-2 rounded-lg text-white text-lg text font-medium flex items-center justify-center hover:cursor-pointer"
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditProperty;
