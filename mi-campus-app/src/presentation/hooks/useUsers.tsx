import { useState } from "react";
import { GetUserByEmail } from "../../core/actions/security/users/user.get.by.email";
import { useQuery } from "@tanstack/react-query";

export const useUserProfile = () => {

    const [email, setEmail] = useState("");
    
    const getUserbyEmailQuery = useQuery({
        queryKey: ["users", "byEmail", email],
        queryFn: () => email ? GetUserByEmail(email) : null,
        enabled: !!email, 
        staleTime: 1000 * 60 * 5 // 5 minutos
    });


    return{
        //Properties
        email,
        setEmail,

        //Methods
        getUserbyEmailQuery
    }
};
