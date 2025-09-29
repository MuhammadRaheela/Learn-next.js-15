import Link from "next/link";
import React, { useEffect, useState } from "react";
import axios from "axios";

const Users = () => {
  const [user, setUser] = useState([]);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    const response = await axios.get("http://localhost:3000/api/user");
    const data = response.data;
    console.log(data);
    setUser(response.data);
  };

  return (
    <>
      <h1 style={{ background: "red" }}>USERPAGE HAI MERA YE BHAI</h1>
      {user.map((v, i) => {
        <div key={i}>
          <h1>
            <Link href={`/User/${v.id}`}>{v.name}</Link>
          </h1>
        </div>;
      })}
    </>
  );
};

export default Users;