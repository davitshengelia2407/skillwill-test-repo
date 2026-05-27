import axios from "axios";
import { useEffect, useState } from "react";

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

const FakeApi = () => {
  const [info, setInfo] = useState<Post[] | null>(null);

  async function Setter() {
    try {
      const response = await (
        await axios.get("https://jsonplaceholder.typicode.com/posts")
      ).data;
      setInfo(response);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    Setter();
  }, [info]);

  return (
    <>
      {info?.map((element) => {
        return (
          <div key={element.id}>
            <span>{element.id}</span>
            <span>{element.userId}</span>
            <p>{element.title}</p>
            <p>{element.body}</p>
          </div>
        );
      })}
    </>
  );
};

export default FakeApi;
