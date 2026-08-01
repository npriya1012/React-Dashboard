import React, { useMemo, useState } from "react";
import { useGetUsersQuery } from "../services/api";
import KPIcard from "../components/KpiCard";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";
import useDebounce from "../hooks/useDebounce";

const Dashboard = () => {
  const { data, isLoading } = useGetUsersQuery();

  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);

  const [currentPage, setCurrentPage] = useState(1);

  const usersPerPage = 5;

const users = useMemo(() => {
  return data.filter(user => user.active);
}, [data]);
  const filteredUsers = useMemo(() => {
    return users.filter((u) =>
      u.firstName.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [users, debouncedSearch]);

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * usersPerPage,
    currentPage * usersPerPage
  );

  if (isLoading) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Analytics Dashboard</h2>

      <div style={{ display: "flex", gap: "20px" }}>
        <KPIcard title="Users" value={users.length} />
        <KPIcard title="Filtered" value={filteredUsers.length} />
      </div>

      <br />

      <SearchBar
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {paginatedUsers.map((u) => (
        <div
          key={u.id}
          style={{
            padding: "10px",
            background: "#fff",
            marginBottom: "10px",
          }}
        >
          {u.firstName}
        </div>
      ))}

      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
};

export default Dashboard;