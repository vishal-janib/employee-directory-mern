const EmployeeList = (props) => {
  const { employeeData, deleteItem } = props;

  const onDeleteItem = (e) => deleteItem(e.target.value);

  return (
    <div>
      <table border="1">
        <thead>
          <tr>
            <th>name</th>
            <th>email</th>
            <th>department</th>
            <th>button</th>
          </tr>
        </thead>
        <tbody>
          {employeeData.map((eachItem) => (
            <tr key={eachItem._id}>
              <td>{eachItem.name}</td>
              <td>{eachItem.email}</td>
              <td>{eachItem.department}</td>
              <td>
                <button value={eachItem._id} onClick={onDeleteItem}>
                  delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default EmployeeList;
