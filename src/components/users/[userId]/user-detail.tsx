import { use } from "react";
import type { User } from "../../../types/users";

export default function userDetail({
  userDetailPromise,
}: {
  userDetailPromise: Promise<User>;
}) {
  const user = use(userDetailPromise);
  return (
    <>
      <div className="max-w-4xl mx-auto px-4 py-8 grid grid-cols-1 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 my-9">
          <div className="flex items-center justify-center">
            <div className="w-48 h-64 flex items-center justify-center  bg-emerald-600! my-5">
              <div className="text-5xl text-pink-50 font-bold">{user.id}</div>
            </div>
          </div>
          <div className="mx-10">
            <div className="text-3xl font-bold text-gray-800 hover:text-blue-400">
              {user.username}
            </div>
            <div className="text-sm text-gray-500 m-1">{user.name}</div>
            <div>
              laudantium enim quasi est quidem magnam voluptate ipsam eos
              tempora quo necessitatibus dolor quam autem quasi reiciendis et
              nam sapiente accusantiu est natus enim nihil est dolore omnis
              voluptatem numquam et omnis occaecati quod ullam at voluptatem
              error expedita pariatur nihil sint nostrum voluptatem reiciendis
              et quia molestiae reprehenderit quasi aspernatur aut expedita
              occaecati aliquam eveniet laudantium omnis quibusdam delectus
              saepe quia accusamus maiores nam est cum et ducimus et vero
              voluptates excepturi deleniti ratione
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 ">
          <div className="flex flex-col items-center justify-center">
            <p className="text-lg font-bold">PHONE</p>
            <p>{user.phone}</p>
          </div>
          <div className="flex flex-col items-center justify-center">
            <p className="text-lg font-bold">EMAIL</p>
            <p>{user.email}</p>
          </div>
          <div className="flex flex-col items-center justify-center">
            <p className="text-lg font-bold">ADDRESS</p>
            <p>
              {user.address.street}, {user.address.suite}
            </p>
          </div>
          <div className="flex flex-col items-center justify-center">
            <p className="text-lg font-bold">COMPANY</p>
            <p>{user.company.name}</p>
          </div>
        </div>
      </div>
    </>
  );
}
