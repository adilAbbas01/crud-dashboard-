import { useEffect, useState } from "react";

function CrudForm(props) {
  const { fields, data, setData, editIndex, setEditIndex } = props;

  // form values
  const [inputData, setInputData] = useState({});

  // error messages
  const [errorMsg, setErrorMsg] = useState({});

  // fill data when edit button is clicked
  useEffect(() => {
    if (editIndex !== null && data[editIndex]) {
      setInputData(data[editIndex]);
      setErrorMsg({});
    }
  }, [editIndex, data]);

  // input change handler
  const handleInput = (e) => {
    const fieldName = e.target.name;
    const fieldValue = e.target.value;

    setInputData({
      ...inputData,
      [fieldName]: fieldValue,
    });

    // clear error while typing
    if (errorMsg[fieldName]) {
      setErrorMsg({
        ...errorMsg,
        [fieldName]: "",
      });
    }
  };

  // submit handler
  const handleFormSubmit = (e) => {
    e.preventDefault();

    let tempErrors = {};

    // check empty fields
    for (let i = 0; i < fields.length; i++) {
      const key = fields[i];
      if (!inputData[key] || inputData[key].trim() === "") {
        tempErrors[key] = "Required field";
      }
    }

    if (Object.keys(tempErrors).length > 0) {
      setErrorMsg(tempErrors);
      return;
    }

    // update or add
    if (editIndex !== null) {
      let copyData = [...data];
      copyData[editIndex] = inputData;
      setData(copyData);
      setEditIndex(null);
    } else {
      setData([...data, inputData]);
    }

    // reset form
    setInputData({});
    setErrorMsg({});
  };

  return (
    <form
      onSubmit={handleFormSubmit}
      className="bg-white p-4 rounded shadow mb-4"
    >
      <h3 className="font-semibold mb-3">
        {editIndex !== null ? "Update Record" : "Add New Record"}
      </h3>

      <div className="grid grid-cols-2 gap-4">
        {fields.map((item) => (
          <div key={item}>
            <label className="text-sm font-medium">
              {item.toUpperCase()} <span className="text-red-500">*</span>
            </label>

            <input
              type="text"
              name={item}
              value={inputData[item] || ""}
              onChange={handleInput}
              className={`border rounded p-2 mt-1 w-full
                ${
                  errorMsg[item]
                    ? "border-red-500"
                    : "border-gray-300"
                }
              `}
            />

            {errorMsg[item] && (
              <p className="text-red-500 text-xs mt-1">
                {errorMsg[item]}
              </p>
            )}
          </div>
        ))}
      </div>

      <button
        type="submit"
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
      >
        {editIndex !== null ? "Save Changes" : "Add Data"}
      </button>
    </form>
  );
}

export default CrudForm;
