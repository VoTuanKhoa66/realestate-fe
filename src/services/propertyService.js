import axios from "axios";

const api = import.meta.env.VITE_API_URL;

export const getProperties = async () => {
    const res = await axios.get(`${api}/properties`);
    return res.data;
}

export const getPropertyById = async (id) => {
    const res = await axios.get(`${api}/properties/${id}`);
    return res.data;
}

