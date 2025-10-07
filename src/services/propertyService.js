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

export const createProperty = async (data) => {
    const res = await axios.post(`${api}/properties`, data)
    return res.data;
}

export const updateProperty = async (id, data) => {
    const res = await axios.put(`${api}/properties/${id}`, data)
    return res.data;
}

export const deleteProperty = async (id) => {
    const res = await axios.delete(`${api}/properties/${id}`);
    return res.data;
}

