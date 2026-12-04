import React from "react";
import './../styles/App.css';
import Provider from "react-redux";

const App = () => {
  return (
    <Provider store={store}>
      <DisplayData />
    </Provider>
  )
}

export default App
