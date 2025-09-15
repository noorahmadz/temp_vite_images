import { useGlobalContext } from "./contex";

const FormSearch = () => {
  const { setsearchTerm } = useGlobalContext();
  const handelSubmit = (e) => {
    e.preventDefault();
    const searchValuse = e.target.elements.search.value;
    if (!searchValuse) return;
    setsearchTerm(searchValuse);
  };
  return (
    <section>
      <h1 className="title">Unplash image </h1>
      <form className="search-form" onSubmit={handelSubmit}>
        <input
          type="text"
          className="form-input search-input "
          name="search"
          placeholder="cat"
        />

        <button type="submit" className="btn">
          Search
        </button>
      </form>
    </section>
  );
};
export default FormSearch;
