function Filters({ setFilter }) {
  return (
    <div className="filters">
      <button onClick={() => setFilter("ALL")}>All</button>
      <button onClick={() => setFilter("DONE")}>Done</button>
      <button onClick={() => setFilter("TODO")}>Todo</button>
    </div>
  );
}

export default Filters;
