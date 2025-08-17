import { BreadcrumbItems } from "@/components/breadcrumb-items";
import PostForm from "../_components/post-form";


export default function Page() {

    return (
        <div>
            <div className="mb-4">
                <h1 className="text-3xl mb-3 font-bold tracking-tight">Post Create</h1>
                <BreadcrumbItems breadcrumbItems={[{ id: 1, title: 'Dashboard', link: '/admin/dashboard' }, { id: 2, title: 'Posts',  link: '/admin/posts'}, { id: 3, title: 'Create'},]} />
            </div>

            <PostForm/>
        </div>
    )
}