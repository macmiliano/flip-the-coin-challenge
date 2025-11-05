import prisma from "@/lib/prisma";
import Image from "next/image";

import Navbar from "./components/navbar";

export default async function Landing() {
  // const users = await prisma.user.findMany();
  return (
    <main>      
    <Navbar />

    </main>
  );
}
