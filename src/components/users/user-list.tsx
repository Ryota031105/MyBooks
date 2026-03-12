import { use } from "react";
import type { User } from "../../types/users";
import { Card } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function userList({
  usersPromise,
}: {
  usersPromise: Promise<User[]>;
}) {
  const users = use(usersPromise);

  return (
    <>
      <div>
        <ul className="p-0 m-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 items-center">
          {users.map((item) => (
            <li key={item.id} className="w-full flex justify-center mb-4">
              <Card className="w-72 p-6 flex flex-col items-center shadow-sm">
                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-emerald-600! mb-4">
                  <span className="text-2xl text-pink-50 font-bold">
                    {item.id}
                  </span>
                </div>

                <Link to={`/users/${item.id}`} className="no-underline!">
                  <div className="text-lg font-bold text-gray-800 hover:text-blue-400">
                    {item.username}
                  </div>
                </Link>
                <div className="text-sm text-gray-500 mt-1">{item.name}</div>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
