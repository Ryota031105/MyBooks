import { ErrorBoundary } from "react-error-boundary";
import { getUserById } from "../../../lib/api/user";
import { Suspense } from "react";
import { useParams } from "react-router-dom";
import UserDetail from "../../../components/users/[userId]/user-detail";

export default function Page() {
  const { userId } = useParams<{ userId: string }>();
  const userDetailPromise = getUserById(Number(userId));

  return (
    <>
      <ErrorBoundary fallback={<>Error</>}>
        <Suspense fallback={<>Loading...</>}>
          <UserDetail userDetailPromise={userDetailPromise}></UserDetail>
        </Suspense>
      </ErrorBoundary>
    </>
  );
}
