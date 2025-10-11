import { redirect } from "next/navigation";
import { PATHS } from "@/configs/constants/paths";

export default function Home() {
  redirect(PATHS.AUTH.register || "/register");
}



