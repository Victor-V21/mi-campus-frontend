
import { useUserProfile } from "../../hooks/useUsers";

export const ProfilePage = () => {

  const { getUserbyEmailQuery } = useUserProfile();

  const user = getUserbyEmailQuery.data;

  if (!user) {
    return <p>No existe el usuario </p>;
  }

  return (
    <>
      <h1>Profile Page</h1>

      {getUserbyEmailQuery.isLoading && <p>Loading...</p>}

      {getUserbyEmailQuery.isError && <p>Error loading user data</p>}

      {user && (
        <div>
          <h2>{user.data?.firstName}</h2>
          <p>Email: {user.data?.email}</p>\
        </div>
      )}
    </>
  )
};
