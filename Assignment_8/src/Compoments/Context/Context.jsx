import { createContext, useState } from "react";

export const counterContext = createContext();

export const CounterProvider = ({ children }) => {
  const [count, setCount] = useState(
    JSON.parse(localStorage.getItem("product-list"))?.length || 0
  );

  const increment = () => {
    setCount((prevCount) => prevCount + 1);
  };

  const decrement = () => {
    setCount((prevCount) => (prevCount > 0 ? prevCount - 1 : 0));
  };

  return (
    <counterContext.Provider value={{ count, increment, decrement }}>
      {children}
    </counterContext.Provider>
  );
};
