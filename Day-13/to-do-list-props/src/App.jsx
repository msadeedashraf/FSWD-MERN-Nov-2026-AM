import "./App.css";
import Content from "./Content";
import Footer from "./Footer";
import Header from "./Header";
import { useState } from "react";

function App() {
   const [items, setItems] = useState([
    { id: 1, checked: false, item: "Get some milk" },
    { id: 2, checked: false, item: "Need Bread" },
    { id: 3, checked: true, item: "Grab some eggs too" },
    { id: 4, checked: true, item: "Grab some eggs too" },
    { id: 5, checked: false, item: "Grab some eggs too" },
    { id: 6, checked: true, item: "Grab some eggs too" },
  ]);


  return (
    <>
      <Header title = "To Do List" />
      <Content 

      items = {items}
      setItems = {setItems}
      
      />    
      <Footer totalItems = {items.length}/>
    </>
  );
}

export default App;
