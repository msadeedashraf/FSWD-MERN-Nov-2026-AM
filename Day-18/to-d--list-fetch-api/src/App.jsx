import AddItem from "./AddItem";
import "./App.css";
import Content from "./Content";
import Footer from "./Footer";
import Header from "./Header";
import { useState, useEffect } from "react";
import SearchItem from "./SearchItem";

function App() {
  
  
  const API_URL = "http://localhost:3000/list";

  //const [items, setItems] = useState(JSON.parse(localStorage.getItem('shoppinglist')))
  const [items, setItems] = useState([]);

  const [fetchError, setFetchError] = useState(null);
  const [isLoading, setIsloading] = useState(true)

  /*
  const [items, setItems] = useState([
  { id: 1, checked: false, item: "Buy some milk" },
  { id: 2, checked: false, item: "Pick up fresh bread" },
  { id: 3, checked: true, item: "Buy a dozen eggs" },
  { id: 4, checked: true, item: "Clean the kitchen" },
  { id: 5, checked: false, item: "Pay the electricity bill" },
  { id: 6, checked: true, item: "Water the plants" },
  { id: 7, checked: false, item: "Pick up laundry" },
  { id: 8, checked: false, item: "Book a dentist appointment" },
  { id: 9, checked: true, item: "Reply to pending emails" },
  { id: 10, checked: false, item: "Go for a 30-minute walk" },
  { id: 11, checked: false, item: "Prepare dinner" },
  { id: 12, checked: true, item: "Organize the study desk" },
  { id: 13, checked: false, item: "Complete React assignment" },
  { id: 14, checked: false, item: "Push project to GitHub" },
  { id: 15, checked: true, item: "Read 10 pages of a book" },
]);
*/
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
