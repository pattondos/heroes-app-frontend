import { Link } from "react-router"
import { SlashIcon } from "lucide-react"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

interface BreadCrumb{
    label: string;
    to: string
}

interface Props{
    currentPage: string;
    breadCrumbs?: BreadCrumb[]
}

export const CustomBreadCrumb = ({ currentPage,breadCrumbs = [] }: Props) => {
    return (
        <Breadcrumb className="my-5" >
            <BreadcrumbList>
                <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                        <Link to="/">Home</Link>
                    </BreadcrumbLink>
                </BreadcrumbItem>
                {
                    breadCrumbs.map((breadCrumb) => (
                        <div className="flex items-center">
                            <BreadcrumbItem >
                                <BreadcrumbSeparator>
                                    <SlashIcon />
                                </BreadcrumbSeparator>
                                <BreadcrumbLink asChild>
                                    <Link to={breadCrumb.to}>{breadCrumb.label}</Link>
                                </BreadcrumbLink>
                            </BreadcrumbItem>
                        </div>
                    ))
                }
                <BreadcrumbSeparator>
                    <SlashIcon />
                </BreadcrumbSeparator>
                
                <BreadcrumbItem>
                    <BreadcrumbLink className="text-black">
                        <Link to="/components">{currentPage}</Link>
                    </BreadcrumbLink>
                </BreadcrumbItem>
                
            </BreadcrumbList>
        </Breadcrumb>
    )
}

