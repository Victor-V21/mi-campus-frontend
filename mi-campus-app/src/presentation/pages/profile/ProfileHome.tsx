import { useEffect } from "react";
import { useUserProfile } from "../../hooks/useUsers";
import { ProfileCard } from "../../components/profile/ProfileCard";

export const ProfilePage = () => {
  const { setEmail, getUserbyEmailQuery } = useUserProfile();

  // cada vez que se monte la página, seteamos el email desde localStorage
  useEffect(() => {
    const storedEmail = localStorage.getItem("email") || "";
    setEmail(storedEmail);
  }, [setEmail]);

  const user = getUserbyEmailQuery.data;
  const userData = user?.data;

  if (getUserbyEmailQuery.isLoading) {
    return <p>Loading...</p>;
  }

  if (getUserbyEmailQuery.isError) {
    return <p>Error: {getUserbyEmailQuery.error?.message || "Error al cargar el usuario"}</p>;
  }

  if (!user?.status) {
    return <p>{user?.message || "No existe el usuario"}</p>;
  }

  return (
    <>
      <h1>Perfil del Usuario</h1>
      <div className="profile-container flex gap-4">
        <ProfileCard name= {userData?.firstName} email= {userData?.email} noAcount={userData?.noAccount} />
      </div>
    </>
  );
};
