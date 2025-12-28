const FileInput = ({onChange, error}) => {
    return (
        <>
            <div>
                <input type="file" name="file" onChange={onChange}/>
                {error && <p>{error}</p>}
            </div>
        </>
    );
};

export default FileInput;