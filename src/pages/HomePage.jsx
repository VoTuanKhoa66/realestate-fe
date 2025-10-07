import { useEffect, useState } from "react";
import { getProperties, deleteProperty } from "../services/propertyService";
import { Link } from "react-router-dom";

export default function HomePage() {
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    getProperties().then(setProperties);
  }, []);

  function DeleteProperty(id) {
    deleteProperty(id).then(() => {
      alert("Property was deleted!");
      setProperties(prev => prev.filter(p => p.id !== id))
    });
  }

  return (
    <div className="p-6 flex flex-col">
      <h1 className="text-2xl text-teal-600 font-bold mb-4 text-center">
        Danh sách bất động sản
      </h1>
      <Link
        className="btn bg-teal-600 p-2 rounded-lg text-white text-sm text font-medium w-fit mb-2"
        to={"/property/new"}
      >
        New
      </Link>
      <div className="grid grid-cols-3 gap-4">
        {properties.map((p) => (
          <div className="border rounded-lg p-3 hover:shadow-md transition">
            <Link
              to={`/property/${p.id}`}
              key={p.id}
            >
              <img
                src={
                  p.image
                    ? p.image
                    : "https://marketplace.canva.com/EAGTwK0wOTg/2/0/1600w/canva-black-and-white-minimalistic-real-estate-flat-illustrative-logo-afTi-1EmZtc.jpg"
                }
                alt={p.title}
                className="rounded mb-2 w-full h-40 object-cover"
              />
              <h2 className="text-lg font-semibold">{p.title}</h2>
              <p>{p.address}</p>
              <p className="text-teal-600 font-bold">
                {Number(p.price).toLocaleString("vi-VN", {
                  maximumFractionDigits: 0,
                  style: "currency",
                  currency: "VND",
                })}
              </p>
            </Link>
            <div className="mt-2 flex flex-row gap-2">
              <Link className="btn bg-blue-500 p-2 rounded-lg text-white text-sm text font-medium w-fit" to={`/property/${p.id}/edit`}>
                Edit
              </Link>
              <button
                className="bg-red-500 p-2 rounded-lg text-white text-sm text font-medium w-fit"
                onClick={() => DeleteProperty(p.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
