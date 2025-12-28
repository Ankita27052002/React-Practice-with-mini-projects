const FileInput = ({onChange, error, value}) => {
    return (
        <>
            <div>
                <input 
                    type="file" 
                    name="file" 
                    onChange={onChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer text-gray-700"
                />
                {value && <p className="text-sm text-gray-600 mt-1">Selected: {value.name}</p>}
                {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
            </div>
        </>
    );
};

export default FileInput;