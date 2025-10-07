import { useEffect, useState } from "react";
import { getProperties } from "../services/propertyService";
import { Link } from "react-router-dom";

export default function HomePage() {
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    getProperties().then(setProperties);
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl text-blue-500 font-bold mb-4 text-center">Danh sách bất động sản</h1>
      <div className="grid grid-cols-3 gap-4">
        {properties.map((p) => (
          <Link
            to={`/property/${p.id}`}
            key={p.id}
            className="border rounded-lg p-3 hover:shadow-md transition"
          >
            <img
              src={p.image? p.image : 'https://marketplace.canva.com/EAGTwK0wOTg/2/0/1600w/canva-black-and-white-minimalistic-real-estate-flat-illustrative-logo-afTi-1EmZtc.jpg'}
              alt={p.title}
              className="rounded mb-2 w-full h-40 object-cover"
            />
            <h2 className="text-lg font-semibold">{p.title}</h2>
            <p>{p.address}</p>
            <p className="text-teal-600 font-bold">{Number(p.price).toLocaleString('vi-VN',{ maximumFractionDigits: 0, style: 'currency', currency:'VND'})}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
