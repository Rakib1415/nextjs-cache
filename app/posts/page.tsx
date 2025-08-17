import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link";

export type Post = {
    id: number;
    title: string;
    description: string;
    createdAt: string;
    updatedAt: string;
  };
  

export default async function Page() {

    const res = await fetch("http://localhost:8000/posts", {next : {tags : ['posts']}});
    const data = await res.json();
    
    return (

        <Card>
  <CardHeader>
    <CardTitle>All Post</CardTitle>
  </CardHeader>
  <CardContent className="space-y-3">
    {
        data?.map((item : Post) => (
            <Link key={item?.id} href={`/posts/${String(item?.id)}`}>
            <div className="border border-white p-4 rounded-2xl text-white">{item?.title}</div>
            </Link>
        ))
    }

  </CardContent>

</Card>
    )
}