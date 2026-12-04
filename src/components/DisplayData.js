import React,{useEffect} from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { fetchDataStart,fetchDataSuccess, fetchDataError } from '../redux/fetchDataSlice'

const DisplayData = () => {
  const { data, loading, error } = useSelector((state) => state.fetchData);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchData = async () => {
      dispatch(fetchDataStart());
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        const data = await response.json();
        dispatch(fetchDataSuccess(data));
      } catch (error) {
        dispatch(fetchDataError(error.message));
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {data && 
      <article>
        {data.map((item) => (
          <><h3 key={item.id}>{item.title}</h3><p>{item.body}</p></>
        ))}
      </article>}
    </div>
  )
}

export default DisplayData
