import { useFormState } from "./custom-hooks/useFormState"
import { useValidation } from "./custom-hooks/useValidation";
import { useLocalStorage } from "./custom-hooks/useLocalStorage";
import TextInput from "./components/TextInput";
import SelectInput from "./components/SelectInput";
import RadioGroup from "./components/RadioGroup";
import TextArea from "./components/TextArea";
import FileInput from "./components/FileInput";
import SubmittedData from "./components/SubmittedData";

const Form = () => {
    const {values, handleChange} = useFormState();
    const {errors, validate} = useValidation();
    const {storedData, saveData} = useLocalStorage("formData");

    const handleSubmit = (e) => {
        e.preventDefault();

        if(!validate(values)) return;

        saveData({
            ...values,
            file: values.file ? values.file.name : "",
        });
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-gray-50">
           <div className="w-full max-w-2xl bg-white p-8 rounded-lg shadow-md">
             <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">Registration Form</h2>
             <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center gap-4">
                    <label className="w-32 text-gray-700 font-medium">Name</label>
                    <div className="flex-1">
                        <TextInput
                            name="name"
                            value={values.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                            error={errors.name}
                        />
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <label className="w-32 text-gray-700 font-medium">Email</label>
                    <div className="flex-1">
                        <TextInput
                            type="email"
                            name="email"
                            value={values.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            error={errors.email}
                        />
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <label className="w-32 text-gray-700 font-medium">Password</label>
                    <div className="flex-1">
                        <TextInput
                            type="password"
                            name="password"
                            value={values.password}
                            onChange={handleChange}
                            placeholder="Enter password"
                            error={errors.password}
                        />
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <label className="w-32 text-gray-700 font-medium">Age</label>
                    <div className="flex-1">
                        <TextInput
                            type="number"
                            name="age"
                            value={values.age}
                            onChange={handleChange}
                            placeholder="Enter your age"
                            error={errors.age}
                        />
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <label className="w-32 text-gray-700 font-medium">Gender</label>
                    <div className="flex-1">
                        <RadioGroup
                            name="gender"
                            options={["Male","Female"]}
                            onChange={handleChange}
                            error={errors.gender}
                        />
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <label className="w-32 text-gray-700 font-medium">Country</label>
                    <div className="flex-1">
                        <SelectInput
                            name="country"
                            value={values.country}
                            options={["India", "USA", "UK"]}
                            onChange={handleChange}
                            error={errors.country}
                        />
                    </div>
                </div>

                <div className="flex items-start gap-4">
                    <label className="w-32 text-gray-700 font-medium pt-2">Address</label>
                    <div className="flex-1">
                        <TextArea
                            name="address"
                            value={values.address}
                            onChange={handleChange}
                            placeholder="Enter your address"
                            error={errors.address}
                        />
                    </div>
                </div>

               <div className="flex items-center gap-4">
                 <label className="w-32 text-gray-700 font-medium">Upload File</label>
                    <div className="flex-1">
                        <FileInput
                            onChange={handleChange}
                            error={errors.file}
                            value={values.file}
                        />
                    </div>
               </div>

                <div className="flex justify-center pt-4">
                    <button type="submit" className="px-8 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                        Submit
                    </button>
                </div>
            </form>

            {storedData && (
                <div>
                    <SubmittedData data={storedData} />
                </div>
            )}
           </div>
        </div>
    );
};

export default Form;