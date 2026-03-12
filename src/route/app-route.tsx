import { Route, Routes } from "react-router-dom";
import HomePage from "../app/page.tsx";
import Layout from "../components/layout/layout.tsx";
import BooksPage from "../app/books/page.tsx";
import UsersPage from "../app/users/page.tsx";
import UserDetailPage from "../app/users/detail/page.tsx";

export default function AppRoute() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="/books" element={<BooksPage />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/users/:userId" element={<UserDetailPage />} />
        </Route>
      </Routes>
    </>
  );
}
