"use client";
import { useEffect, useState } from "react";

type User = {
  id: string | number;
  name?: string | null;
  email?: string | null;
  created_at?: string | null;
};

export default function About() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const fetchUsers = async () => {};
    fetchUsers();
  }, []);

  return (
    <div>
      <h1>About Page</h1>
      <h1>List of users</h1>
    </div>
  );
}
