import { useState } from 'react'
import './App.css';
import { addData, RemoveData, EditData, SortData, SearchData } from './action/action';
import { useSelector, useDispatch } from 'react-redux';

function App() {

  const dispatch = useDispatch();
  const selector = useSelector((selector) => selector.formReducer);

  const [isEdit, setisEdit] = useState(-1);

  const [searchfield, setSearchField] = useState("")

  const [obj, SetObj] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleSubmit = () => {
    if (isEdit !== -1) {
      dispatch(EditData(obj, isEdit));

    } else {
      dispatch(addData(obj));

    }


  };




  const handlechange = (e) => {
    SetObj({ ...obj, [e.target.name]: e.target.value })
  };

  const handleSort = () => {
    dispatch(SortData());
  };

  const editedData = (item, idx) => {
    SetObj(item);
    setisEdit(idx);
  }




  return (
    <>
      <div>
        <input type='text' id='username' name='username' placeholder='Enter Username' value={obj.username} onChange={handlechange} />
        <br></br><br></br>
        <input type='email' id='email' name='email' placeholder='Enter Your Email' value={obj.email} onChange={handlechange} />
        <br></br><br></br>
        <input type='password' id='password' name='password' placeholder='Enter Password' value={obj.password} onChange={handlechange} /><br></br><br></br>
        <button type='submit' onClick={handleSubmit}>
          {isEdit !== -1 ? "Update" : "Submit"}
        </button>

        <br></br><br></br>

        <input type='search' id='search' name='search' placeholder='SEARCH HERE...' onChange={(e) => setSearchField(e.target.value)} />
        <button type='button' onClick={() => dispatch(SearchData(searchfield))}>SEARCH</button><br></br><br></br>

        <button type='button' onClick={handleSort}>SORT</button><br></br><br></br>

      </div>

      <table>
        <thead>
          <tr>
            <th>username</th>
            <th>email</th>
            <th>password</th>
            <th>DELETE:</th>
            <th>EDIT:</th>
          </tr>
        </thead>
        <tbody>
          {
            selector?.map((item, index) => {
              return (
                <tr key={index}>
                  <td>{item.username}</td>
                  <td>{item.email}</td>
                  <td>{item.password}</td>
                  <td><button type='button' onClick={() => dispatch(RemoveData(index))}>DELETE</button></td>
                  <td><button type='button' onClick={() => editedData(item, index)}>EDIT</button></td>
                </tr>
              )
            })
          }

        </tbody>
      </table>
    </>
  )
}

export default App;
