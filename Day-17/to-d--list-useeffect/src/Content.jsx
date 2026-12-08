
import ItemList from "./ItemList";

//For React Icons
//https://www.npmjs.com/package/react-icons
//https://react-icons.github.io/react-icons/search/#q=Trash

const Content = ({ items, handleCheck, handleDelete }) => {
  
  return (
    
    <main>
      {items.length ? (
        <ItemList 
        items = {items}
        handleCheck = {handleCheck}
        handleDelete = {handleDelete}        
        />
      ) : (
        <p> No Items present in the list </p>
      )}
    </main>
  );
};

export default Content;
