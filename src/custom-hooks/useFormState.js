import { useState } from "react";

const initialState = {
    name: "",
    email: "",
    password: "",
    age: "",
    gender: "",
    country: "",
    address: "",
    file: null,
};

export const useFormState = () => {
    const [values, setValues] = useState(initialState);

    const handleChange = (e) => {
        const {name, value, type, files} = e.target;
        setValues((prev) => ({
            ...prev,
            [name]: type === "file" ? files[0] : value,
        }));
    };

    return {values, setValues, handleChange};
};
