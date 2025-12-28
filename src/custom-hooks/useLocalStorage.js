import {useState, useEffect} from "react";

export const useLocalStorage = (key) => {
    const [storedData, setStoredData] = useState(null);

    useEffect(()=> {
        const data = localStorage.getItem(key);
        if(data) setStoredData(JSON.parse(data));
    }, [key]);

    const saveData = (value) => {
        localStorage.setItem(key, JSON.stringify(value));
        setStoredData(value);
    };

    return {storedData, saveData};
};
