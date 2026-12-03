import AddItem from "./AddItem";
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

  const handleCheck = (id) => {
    //console.log(`key : ${id}`);

    const listItems = items.map((item) =>
      item.id === id ? { ...item, checked: !item.checked } : item,
    );

    console.log(listItems);
    setItems(listItems);
    localStorage.setItem("shopping-list", JSON.stringify(listItems));
  };

  const handleDelete = (id) => {
    //console.log(`key : ${id}`);

    const listItems = items.filter(  (item) => item.id !== id   )
    setItems(listItems);
    localStorage.setItem("shopping-list", JSON.stringify(listItems));

  };

  return (
    <>
      <Header title = "To Do List" />
      <AddItem/>
      <Content 
      handleCheck = {handleCheck}
      handleDelete = {handleDelete}
      items = {items}
      
      
      />    
      <Footer totalItems = {items.length}/>
    </>
  );
}

export default App;
