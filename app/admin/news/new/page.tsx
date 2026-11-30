import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import NewsForm from "@/components/admin/NewsForm";
export default async function NewNewsPage(){if(!await getAdminSession())redirect("/admin");return <div className="admin-page"><div className="admin-wrap"><div className="admin-top"><h1 className="admin-title">नई खबर प्रकाशित करें</h1></div><NewsForm/></div></div>;}
