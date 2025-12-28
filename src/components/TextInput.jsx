const TextInput = ({
    type = "text",
    name,
    value,
    onChange,
    placeholder,
    error
}) => {
    return (
        <>
            <div>
                <input 
                    type={type} 
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                />

                {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
            </div>
        </>
    );
};

export default TextInput;

