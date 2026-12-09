import ItemList from "./ItemList";

//For React Icons
//https://www.npmjs.com/package/react-icons
//https://react-icons.github.io/react-icons/search/#q=Trash

const Content = ({ items, handleCheck, handleDelete }) => {
  
  return (
    
    <>
      {items.length ? (
        <ItemList 
        items = {items}
        handleCheck = {handleCheck}
        handleDelete = {handleDelete}        
        />
      ) : (
        <p> List is empty </p>
      )}
    </>
  );
};

export default Content;
