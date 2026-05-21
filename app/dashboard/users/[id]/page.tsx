export async function generateStaticParams() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users", {
    cache: "force-cache",
  });
  const users = await response.json();
  //   console.log("Fetched users for static params:", users);
  return users.map((users: any) => {
    return {
      id: users.id.toString(),
    };
  });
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
    <div>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
    </div>
  );
}
