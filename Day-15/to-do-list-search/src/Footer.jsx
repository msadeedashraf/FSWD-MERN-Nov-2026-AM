

const Footer = ({totalItems}) => {
  return (
    <footer>
    <h3>{totalItems} {totalItems === 1 ? "item" : "items" } in the List </h3>
    </footer>
  )
}

export default Footer