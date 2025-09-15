import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useGlobalContext } from "./contex";

const url = `https://api.unsplash.com/search/photos?client_id=${
  import.meta.env.VITE_API_KEY
} `;
console.log(import.meta.env.VITE_API_KEY);

const Galery = () => {
  const { searchTerm } = useGlobalContext();
  const response = useQuery({
    queryKey: ["images"],
    queryFn: async () => {
      const result = await axios.get(`${url}&query=${searchTerm}`);
      return result.data;
    },
  });
  console.log(response);

  if (response.isLoading) {
    return (
      <section className="image-container">
        <h2>isLooding...</h2>
      </section>
    );
  }

  if (response.isError) {
    return (
      <section className="image-container">
        <h2>There was an error...</h2>
      </section>
    );
  }

  const results = response.data.results;
  if (results.length < 1) {
    <section className="image-container">
      <h2>no result found...</h2>
    </section>;
  }
  return (
    <section className="image-comtainer">
      {results.map((item) => {
        const url = item?.urls?.reguler;
        console.log(item.urls);

        return (
          <img src={item.urls} key={item.id} alt={item.alt_description}></img>
        );
      })}
    </section>
  );
};
export default Galery;
