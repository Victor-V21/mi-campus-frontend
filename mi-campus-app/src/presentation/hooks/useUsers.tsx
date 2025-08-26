import { useState } from "react";
import { GetUserByEmail } from "../../core/actions/security/users/user.get.by.email";
import { useQuery } from "@tanstack/react-query";

export const useUserProfile = () => {

    const [email] = useState("");
    // const [page, setPage] = useState(1);
    // const [pageSize, setPageSize] = useState(10);
    // const [searchTerm, setSearchTerm] = useState("");
    
    const getUserbyEmailQuery = useQuery({
        queryKey: ["users", "byEmail", email],
        queryFn: () => email ? GetUserByEmail(email) : null,
        enabled: !!email, 
        staleTime: 1000 * 60 * 5 // 5 minutos
    });

    return{
        email,

        getUserbyEmailQuery
    }
};
