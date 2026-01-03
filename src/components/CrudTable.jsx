function CrudTable(props) {
  const { fields, dataList, setDataList, setEditIndex } = props;

  // delete record
  const handleDelete = (rowIndex) => {
    const remainingData = dataList.filter((item, i) => i !== rowIndex);
    setDataList(remainingData);
    setEditIndex(null); // reset edit mode
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-200">
            {fields.map((name) => (
              <th key={name} className="border p-2 text-left">
                {name.toUpperCase()}
              </th>
            ))}
            <th className="border p-2 text-left">ACTION</th>
          </tr>
        </thead>

        <tbody>
          {dataList.length === 0 && (
            <tr>
              <td
                colSpan={fields.length + 1}
                className="border p-3 text-center text-gray-500"
              >
                No records found
              </td>
            </tr>
          )}

          {dataList.map((item, rowIndex) => (
            <tr key={rowIndex}>
              {fields.map((field) => (
                <td key={field} className="border p-2">
                  {item[field]}
                </td>
              ))}

              <td className="border p-2">
                <button
                  onClick={() => setEditIndex(rowIndex)}
                  className="bg-yellow-400 px-3 py-1 rounded mr-2"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(rowIndex)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CrudTable;
