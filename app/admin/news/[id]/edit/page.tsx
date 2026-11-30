import { notFound, redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import News from "@/models/News";
import NewsForm from "@/components/admin/NewsForm";
export const dynamic = "force-dynamic";
export default async function EditNewsPage({params}:{params:Promise<{id:string}>}){if(!await getAdminSession())redirect("/admin");const {id}=await params;await connectDB();const item=await News.findById(id).lean() as any;if(!item)notFound();const initial={id:item._id.toString(),title:item.title,summary:item.summary,content:item.content,category:item.category,coverImage:item.coverImage||"",coverImagePublicId:item.coverImagePublicId||"",videoUrl:item.videoUrl||"",author:item.author||"न्यूज़ डेस्क",status:item.status,isBreaking:!!item.isBreaking};return <div className="admin-page"><div className="admin-wrap"><div className="admin-top"><h1 className="admin-title">खबर एडिट करें</h1></div><NewsForm initial={initial}/></div></div>;}
