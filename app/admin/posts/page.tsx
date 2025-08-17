import { BreadcrumbItems } from "@/components/breadcrumb-items";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import PostsTable from "./_components/PostsTable";


export default function Page() {

    return (
        <div>
            <div className="mb-8">
                <div className="flex justify-between items-center">
                <h1 className="text-3xl mb-3 font-bold tracking-tight">Posts</h1>
                <Link href={'/admin/posts/create'}><Button variant={'outline'}>Add Post</Button></Link>
                </div>
                <BreadcrumbItems breadcrumbItems={[{ id: 1, title: 'Dashboard', link: '/admin/dashboard' }, { id: 2, title: 'Posts' },]} />
            </div>
            <PostsTable/>
        </div>
    )
}