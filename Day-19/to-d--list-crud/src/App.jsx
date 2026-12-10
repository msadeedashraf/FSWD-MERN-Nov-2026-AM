import AddItem from "./AddItem";
import "./App.css";
import Content from "./Content";
import Footer from "./Footer";
import Header from "./Header";
import { useState, useEffect } from "react";
import SearchItem from "./SearchItem";
import apiRequest from "./apiRequest"

function App() {
  const API_URL = "http://localhost:3000/list";

  const [items, setItems] = useState([]);

  const [fetchError, setFetchError] = useState(null);
  const [isLoading, setIsloading] = useState(true)


  const [newItem, setNewItem] = useState("");
  const [search, setSearch] = useState("");

  //console.log('Before useEffect')

  useEffect(() => {
    const fectItems = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw Error("Error receiving Data");
        const listItems = await response.json();
        console.log(listItems);
        setItems(listItems);
        setFetchError(null);
      } catch (err) {
        //console.log(err.stack)
        setFetchError(err.message);
      }finally
      {
        setIsloading(false)
      }

    };


    //setTimeout(()=>{    } , 2000)

    setTimeout(() => {    
  (async () => fectItems())();  
    },5000);

//(async () => fectItems())();

    
  }, []);

  useEffect(() => {
    //console.log('inside useEffect')
    localStorage.setItem("shopping-list", JSON.stringify(items));
  }, [items]);

  //console.log('After useEffect')

  const addItem = (item) => {
    const id = items.length ? items[items.length - 1].id + 1 : 1;
    const myNewItem = { id, checked: false, item };
    const listItems = [...items, myNewItem];
  //Add in the list  
    setItems(listItems);
  };
  const handleCheck = (id) => {
    //console.log(`key : ${id}`);
    const listItems = items.map((item) =>
      item.id === id ? { ...item, checked: !item.checked } : item,
    );

    console.log(listItems);
    setItems(listItems);
  };

  const handleDelete = (id) => {
    //console.log(`key : ${id}`);

    const listItems = items.filter((item) => item.id !== id);
    //Update the List
    setItems(listItems);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    //console.log('Submit')
    //console.log(newItem)

    //Add Item

    if (!newItem) return;
    addItem(newItem);

    setNewItem("");
  };
  return (
    <>
      <Header title="To Do List" />
      <AddItem
        newItem={newItem}
        setNewItem={setNewItem}
        handleSubmit={handleSubmit}
      />
      <SearchItem search={search} setSearch={setSearch} />

      <main>
        {isLoading && <p style={{color:"orange"}}> Data is currently loading, please wait</p> }
        {fetchError && <p style={{ color: "red" }}>{`Error ${fetchError}`}</p>}

        {!fetchError &&  !isLoading && (
          <Content
            items={items.filter((item) =>
              item.item.toLowerCase().includes(search.toLowerCase()),
            )}
            handleCheck={handleCheck}
            handleDelete={handleDelete}
          />
        )}
      </main>

      <Footer totalItems={items.length} />
    </>
  );
}

export default App;
