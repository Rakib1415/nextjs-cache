import Link from "next/link"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

type BreadcrumbItem = {
  title: string;
  id: number;
  link?: string;
}

type BreadcrumbItemsProps = {
  breadcrumbItems: BreadcrumbItem[]
}

export function BreadcrumbItems({ breadcrumbItems }: BreadcrumbItemsProps) {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        {
          breadcrumbItems?.map((bItem, index) => {
            return index !== breadcrumbItems?.length - 1 ? (<div className="flex items-center gap-4" key={bItem?.id}><BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href={bItem?.link ?? "/"}>{bItem?.title}</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
              <BreadcrumbSeparator /></div>) : (<BreadcrumbItem key={bItem?.id}>
                <BreadcrumbPage>{bItem?.title}</BreadcrumbPage>
              </BreadcrumbItem>)
          })
        }
      </BreadcrumbList>
    </Breadcrumb>
  )
}
