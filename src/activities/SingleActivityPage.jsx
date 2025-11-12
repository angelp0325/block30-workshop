import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getActivityById, deleteActivity } from "../api/activities";
import { useAuth } from "../auth/AuthContext";
import { useState } from "react";

export default function SingleActivityPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();
  const [error, setError] = useState(null);

  const {
    data: activity,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["activity", id],
    queryFn: () => getActivityById(id),
  });

  const handleDelete = async () => {
    try {
      await deleteActivity(token, id);
      navigate("/");
    } catch (e) {
      setError(e.message);
    }
  };

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p role="alert">Error loading activity.</p>;

  return (
    <>
      <h1>{activity.name}</h1>
      <p>{activity.description}</p>
      <p>Created by: {activity.creatorName}</p>
      {token && <button onClick={handleDelete}>Delete</button>}
      {error && <p role="alert">{error}</p>}
    </>
  );
}
