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

  /*
  useEffect(() => {
    //console.log('inside useEffect')
    localStorage.setItem("shopping-list", JSON.stringify(items));
  }, [items]);

  */
  //console.log('After useEffect')

  //Important the latest version of the json-server doesn't support the numeric id 

  //npm list json-server
  //npm uninstall json-server
  //So revert to json-server@0.17.4 version
  //npm install json-server@0.17.4 --save-dev
  //npx json-server --watch list.json --port 3000


  const addItem = async (item) => {
    const id = items.length ?  Number(items[items.length - 1].id) + 1 : 1;

    // const id = items.length
    //   ? String(Math.max(...items.map(item => Number(item.id))) + 1)
    //   : "1";

    const myNewItem = { id, checked: false, item };
    const listItems = [...items, myNewItem];
    setItems(listItems);
    //Add in the list  
    
    const postOptions = {
      method: 'POST',
      headers : {  
        'Content-Type' : 'application/json'
      },
      body : JSON.stringify(myNewItem)      
    }
    const result = await apiRequest(API_URL,postOptions )

    if (result) setFetchError(result)


  };
  const handleCheck = async (id) => {
    //console.log(`key : ${id}`);
    const listItems = items.map((item) =>
      item.id === id ? { ...item, checked: !item.checked } : item,
    );

    console.log(listItems);
    setItems(listItems);
    //Needs to update

    const myItem = listItems.filter( (item) => item.id === id  )

    const updateOptions = {
      method: 'PATCH',
      headers : {  
        'Content-Type' : 'application/json'
      },
      body : JSON.stringify({checked: myItem[0].checked})      
    }
    const reqURL = `${API_URL}/${id}`
    const result = await apiRequest(reqURL,updateOptions )

    if (result) setFetchError(result)

  };

  const handleDelete = async (id) => {
    //console.log(`key : ${id}`);

    const listItems = items.filter((item) => item.id !== id);
    setItems(listItems);
    //Delete the List item
    const deleteOptions = { method:'DELETE'}
    const reqURL = `${API_URL}/${id}`
    const result = await apiRequest(reqURL,deleteOptions )

    if (result) setFetchError(result)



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
