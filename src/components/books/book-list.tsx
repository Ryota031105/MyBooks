import { use } from "react";
import type { Book } from "../../types/book";

export default function BookList({
  booksPromise,
}: {
  booksPromise: Promise<Book[]>;
}) {
  const books = use(booksPromise);

  return (
    <>
      <div>
        <ul className="p-0 m-0">
          {books.map((item: Book) => (
            <li key={item.id}>{item.title}</li>
          ))}
        </ul>
      </div>
    </>
  );
}
