import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPropertyById } from "../../services/propertyService";

function PropertyDetail() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);

  useEffect(() => {
    getPropertyById(id).then(setProperty);
  }, [id]);

  if (!property) return <p>Loading...</p>;
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-2">{property.title}</h1>
      <img
        src={property.image? property.image : "https://marketplace.canva.com/EAGTwK0wOTg/2/0/1600w/canva-black-and-white-minimalistic-real-estate-flat-illustrative-logo-afTi-1EmZtc.jpg"}
        alt={property.title}
        className="w-full h-full object-cover rounded"
      />
      <p className="mt-3 text-gray-700">{property.description}</p>
      <p className="mt-2 text-teal-600 font-bold">Giá: {Number(property.price).toLocaleString('vi-VN',{ maximumFractionDigits: 0, style: 'currency', currency:'VND'})}</p>
      <p className="mt-2 text-sm text-gray-500">Địa chỉ: {property.address}</p>
    </div>
  );
}

export default PropertyDetail;
