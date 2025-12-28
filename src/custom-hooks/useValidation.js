import { useState } from "react";

export const useValidation = () => {
    const [errors, setErrors] = useState({});

    const validate = (values) => {
        const err = {};

        if(!values.name) err.name = "Name is required";
        if(!values.email) err.email = "Email is required";
        else if(!/\S+@\S+\.\S+/.test(values.email))
            err.email = "Invalid email";

        if(!values.password) err.password = "Password is required";
        else if(values.password.length < 6) 
            err.password = "Min 6 characters required";

        if (!values.age) err.age = "Age is required";
        if (!values.gender) err.gender = "Gender is required";
        if (!values.country) err.country = "Country is required";
        if (!values.address) err.address = "Address is required";

        if(!values.file) err.file = "File is required";
        else if(values.file.size > 2 * 1024 * 1024)
            err.file = "File size should be less than 2 MB";

        setErrors(err);
        return Object.keys(err).length === 0;
    };

    return {errors, validate};
};
