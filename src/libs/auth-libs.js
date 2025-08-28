import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export const getUserSession = async()=>{
    const response = await getServerSession(authOptions)
    return response?.user
}