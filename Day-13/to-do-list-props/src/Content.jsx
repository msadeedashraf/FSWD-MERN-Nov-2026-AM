
import { FaTrashAlt } from "react-icons/fa";

//For React Icons
//https://www.npmjs.com/package/react-icons
//https://react-icons.github.io/react-icons/search/#q=Trash

const Content = ({items, setItems}) => {
 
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

      {/* {  items.length ? true :  false } */}

{items.length ?  (    <ul>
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
      </ul> )    :  (<p> No Items present in the list </p>) }
    



    </main>
    // <p style={{color:'grey', textAlign:'center'}}>Hello {handleNameChange()}</p>
  );
};

export default Content;
