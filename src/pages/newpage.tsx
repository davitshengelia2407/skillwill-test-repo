import { useContext } from "react";
import { Link } from "react-router-dom";
import { CounterContexxt } from "../components/Contexts/CounterContext";

const NewPage = () => {
  const context = useContext(CounterContexxt);
  if (!context) return null;

  const { number } = context;

  return (
    <div>
      <p>Current count: {number}</p>
      <Link to="/">Back to main page</Link>
    </div>
  );
};

export default NewPage;