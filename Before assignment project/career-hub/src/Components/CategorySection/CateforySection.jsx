import { useEffect, useState } from "react";
import Category from "../Category/Category";

export default function CateforySection() {
  const [categories, setCategories] = useState([]);

  console.log(categories);
  useEffect(() => {
    fetch("./categories.json")
      .then((res) => res.json())
      .then((data) => setCategories(data));
  }, []);

  return (
    <div className="mb-12">
      <h1 className="text-6xl font-bold text-center">Job Category List</h1>
      <p className="text-center mt-4">
        Explore thousands of job opportunities with all the information you
        need. Its your future
      </p>
      <div className="flex gap-6 mt-16">
        {categories.map((category) => (
          <Category category={category} key={category.id}></Category>
        ))}
      </div>
    </div>
  );
}
