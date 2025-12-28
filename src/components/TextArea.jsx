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
                />

                {error && <p>{error}</p>}
            </div>
        </>
    );
};

export default TextArea;