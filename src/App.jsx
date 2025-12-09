import { useEffect, useState } from "react";

function App() {
  const [post, setPost] = useState([]);
  const [page, setPage] = useState(1);
  const [postPerPage, setPostPerPage] = useState(10);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        const resData = await res.json();
        setPost(resData);
      } catch (error) {}
    };
    fetchData();
  }, []);
  const lastIndex = page * postPerPage;
  const startIndex = lastIndex - postPerPage;
  const pagination = post.slice(startIndex, lastIndex);
  const count = post.length / postPerPage;
  console.log("count", count);
  const pages = [];
  for (let i = 1; i <= count; i++) {
    pages.push(i);
  }
  console.log("pages", pages);
  return (
    <>
      <div className="min-h-screen min-w-screen bg-gray-300">
        <h1 className="text-blue-500 text-center text-3xl font-bold uppercase">
          Pagination
        </h1>

        <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
          <table className="w-full text-sm text-left rtl:text-right text-body">
            <thead className="text-sm text-body bg-neutral-secondary-soft border-b rounded-base border-default">
              <tr>
                <th scope="col" className="px-6 py-3 font-medium">
                  ID
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  Title
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                  Body
                </th>
              </tr>
            </thead>
            <tbody>
              {pagination.map((item) => (
                <tr
                  key={item.id}
                  className="bg-neutral-primary border-b border-default"
                >
                  <th
                    scope="row"
                    className="px-6 py-4 font-medium text-heading whitespace-nowrap"
                  >
                    {item.id}
                  </th>
                  <td className="px-6 py-4">{item.title}</td>
                  <td className="px-6 py-4">{item.body.slice(0, 50)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex justify-center">
          <button
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
            className="p-2 m-2 bg-white text-center cursor-pointer "
          >
            Prev
          </button>
          {pages.map((num) => (
            <span
              onClick={() => setPage(num)}
              className={`p-2 m-2 ${
                page == num ? "bg-gray-500" : "bg-white"
              } w-10 text-center cursor-pointer`}
            >
              {num}
            </span>
          ))}
          <button
            onClick={() => setPage(page + 1)}
            className="p-2 m-2 bg-white text-center cursor-pointer"
            disabled={page >= 10}
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
