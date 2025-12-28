const TextArea = ({
    name,
    value,
    onChange,
    placeholder,
    error,
}) => {
    return (
        <>
            <div>
                <textarea
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    rows="3"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none text-gray-900"
                />

                {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
            </div>
        </>
    );
};

export default TextArea;