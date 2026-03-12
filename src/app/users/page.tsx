import { ErrorBoundary } from "react-error-boundary";
import { getUsers } from "../../lib/api/user";
import { Suspense } from "react";
import UserList from "../../components/users/user-list";

export default function Page() {
  const usersPromise = getUsers();

  return (
    <>
      <ErrorBoundary fallback={<>Error</>}>
        <Suspense fallback={<>Loading...</>}>
          <UserList usersPromise={usersPromise} />
        </Suspense>
      </ErrorBoundary>
    </>
  );
}
