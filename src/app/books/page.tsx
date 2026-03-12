import { Suspense } from "react";
import BookList from "../../components/books/book-list";
import { getBooks } from "../../lib/api/book";
import { ErrorBoundary } from "react-error-boundary";

export default function Page() {
  const booksPromise = getBooks();

  return (
    <>
      <ErrorBoundary fallback={<>Error</>}>
        <Suspense fallback={<>Loading...</>}>
          <BookList booksPromise={booksPromise} />
        </Suspense>
      </ErrorBoundary>
    </>
  );
}
