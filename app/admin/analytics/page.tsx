import { BreadcrumbItems } from "@/components/breadcrumb-items";


export default function Page() {

    return (
        <div>
            <div>
                <h1 className="text-3xl mb-3 font-bold tracking-tight">Analytics</h1>
                <BreadcrumbItems breadcrumbItems={[{ id: 1, title: 'Dashboard', link: '/admin/dashboard' }, { id: 2, title: 'Analytics' },]} />
            </div>
        </div>
    )
}