import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchDataStart,
  fetchDataSuccess,
  fetchDataError,
} from "../redux/fetchDataSlice";

const DisplayData = () => {
  const { data, loading, error } = useSelector((state) => state.fetchData);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchData = async () => {
      dispatch(fetchDataStart());
      try {
        const response = await fetch("https://api.lorem.com/ipsum");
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
      {data && (
        <article>
          <h3>{data.title}</h3>
          <p>{data.body}</p>
        </article>
      )}
    </div>
  );
};

export default DisplayData;
