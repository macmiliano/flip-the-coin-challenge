import { PrismaClient } from "@prisma/client";

export default async function Landing() {
  const prisma = new PrismaClient();
  const users = await prisma.user.findMany();

  return (
    <div>
      <ul>
        {users.map((user) => {
          <li key={user.id}>
            {" "}
            {user.name} - {user.email}
          </li>;
        })}
      </ul>
    </div>
  );
}
