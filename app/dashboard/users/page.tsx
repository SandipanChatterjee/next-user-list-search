import Link from "next/link";
import UserSearch from "./_components/UserSearch";

export default async function UsersPage() {
  // SSR: fetch fresh data on every request
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    cache: "no-store",
  });
  const users = await res.json();

  // console.log("Fetched users:", users);

  return <UserSearch users={users} />;

  // return (
  //   <div>
  //     {users?.map((user: any) => (
  //       <article key={user.id}>
  //         <Link href={`/dashboard/users/${user.id}`}>{user.name}</Link>
  //       </article>
  //     ))}
  //   </div>
  // );
}
