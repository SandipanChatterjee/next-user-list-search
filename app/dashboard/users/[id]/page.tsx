import UserDetailClient from "../_components/UserDetailClient";

type UserParam = {
  id: number;
};

export async function generateStaticParams() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users", {
    cache: "force-cache",
  });
  const users: UserParam[] = await response.json();
  //   console.log("Fetched users for static params:", users);
  return users.map((user) => ({
    id: user.id.toString(),
  }));
}

export default async function UserPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
    cache: "force-cache",
  });
  const user = await res.json();

  //   console.log("Fetched user:", user);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">{user.name}</h1>
        <p className="text-slate-600">{user.email}</p>
      </div>
      <UserDetailClient id={id} name={user.name} email={user.email} />
    </div>
  );
}
