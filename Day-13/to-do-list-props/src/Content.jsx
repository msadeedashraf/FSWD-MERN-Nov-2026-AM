import { useState } from "react";
import { FaTrashAlt } from "react-icons/fa";

//For React Icons
//https://www.npmjs.com/package/react-icons
//https://react-icons.github.io/react-icons/search/#q=Trash

const Content = () => {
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
    <main>
      <ul>
        {items.map((item) => (
          <li className="item" key={item.id}>
            <input
              type="checkbox"
              checked={item.checked}
              onChange={() => handleCheck(item.id)}
            />
            <label
              style={item.checked ? { textDecoration: "line-through" } : null}
              onDoubleClick={() => handleCheck(item.id)}
            >
              {item.item}{" "}
            </label>

            <FaTrashAlt
              role="button"
              tabIndex={0}
              onClick={() => handleDelete(item.id)}
            />
          </li>
        ))}
      </ul>
    </main>
    // <p style={{color:'grey', textAlign:'center'}}>Hello {handleNameChange()}</p>
  );
};

export default Content;
