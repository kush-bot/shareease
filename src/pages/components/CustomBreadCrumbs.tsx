import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
} from "../../components/ui/breadcrumb";
import { useLocation } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const breadcrumbData: { [key: string]: { label?: string; href?: string, current?: boolean }[] } = {
  "/dash": [
    { label: "Home", href: "/" },
    { label: "Dashboard", current: true }
  ],
  "/profile": [
    { label: "Home", href: "/" },

    { label: "Profile", current: true }
  ],
  "/upload":[
    {label:"Home",href:'/'},
    {label:"Dashboard",href:'/dash',current:false},
    {label:"Upload", href:'/upload',current:true}
  ],
  "/documents": [
    { label: "Home", href: "/" },
    { label: "Dashboard", href: "/dash" },
    { label: "Documents", current: true }
  ],
  "/documents/reports": [
    { label: "Home", href: "/" },
    { label: "Dashboard", href: "/dash" },
    { label: "Documents", href: "/documents" },
    { label: "Reports", current: true }
  ],
  "/documents/reports/monthly": [
    { label: "Home", href: "/" },
    { label: "Dashboard", href: "/dash" },
    { label: "Documents", href: "/documents" },
    { label: "Reports", href: "/documents/reports" },
    { label: "Monthly Report", current: true }
  ],
  "/settings": [
    { label: "Home", href: "/" },
    { label: "Dashboard", href: "/dash" },
    { label: "Settings", current: true }
  ],
  "/settings/account": [
    { label: "Home", href: "/" },
    { label: "Dashboard", href: "/dash" },
    { label: "Settings", href: "/settings" },
    { label: "Account", current: true }
  ],
};


const Breadcrumbs = () => {
  const url = useLocation();
  const breadcrums = breadcrumbData[url.pathname] || [];

  return (
    <div className="bg-white">
      <Breadcrumb>
        {breadcrums.map((crumb,index)=>(
    
          <BreadcrumbItem key={index}>
            {crumb.href && !crumb.current? (
              <BreadcrumbLink 
              className="text-md 
              font-medium
            "
              aria-current="false"
              href={crumb.href}>
                {crumb.label}
              </BreadcrumbLink>
            ):(
              <BreadcrumbLink
                aria-current="page"
                className=" font-bold"
              >
                {crumb.label}
              </BreadcrumbLink>)}
              {index < breadcrums.length - 1 && (
            // <BreadcrumbSeparator>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            // </BreadcrumbSeparator>
          )}
          
          </BreadcrumbItem>

        ))}
        
      </Breadcrumb>

    </div>
  )
}

export default Breadcrumbs;
