import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar
  } from "../../components/ui/sidebar"
  import { Home, Settings, User, FileText } from "lucide-react"
  import logo from "../../../public/logo.png";
  import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu";
  import UserAvatar  from "../components/User.";
  import user from "../../../public/user.jpg"
import { DropdownMenuSeparator } from "../../components/ui/dropdown-menu";
  
  const items = [
    {
      title: "Dashboard",
      url: "/dash",
      icon: Home,
    },
    {
      title: "Profile",
      url: "/profile", 
      icon: User,
    },
    {
      title: "Documents",
      url: "/documents",
      icon: FileText,
    },
    {
      title: "Settings",
      url: "/settings",
      icon: Settings,
    },
  ]

  
  export function AppSidebar() {
    const {open}= useSidebar();
    return (
      <Sidebar variant="inset" className="bg-white " collapsible="icon" >
        <SidebarContent className="bg-white">
          <SidebarGroup className="">
            <SidebarGroupLabel className="flex "><img src={logo} className="h-30 pl--10 flex  "></img></SidebarGroupLabel>
            <SidebarGroupContent className="mt-10">
              <SidebarMenu>
                {items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild className="mt-5">
                      <a href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <SidebarMenuItem className="ml-0">
                  {open ? (
                    <UserAvatar 
                      username="Kushal" 
                      imgUrl={user} 
                      mail="kushal@example.com" 
                    />
                  ) : (
                    <div className="flex items-center justify-center">
                      <img 
                        src={user} 
                        alt="User" 
                        className="h-8 w-15 rounded-2xl"
                      />
                    </div>
                  )}
                  </SidebarMenuItem>
                </DropdownMenuTrigger>
                <DropdownMenuContent 
                align={open ? "start" : "center"}
                className="min-w-[200px] bg-white rounded-md shadow-lg border border-gray-200 p-1"
              >
                <DropdownMenuItem className="flex items-center gap-2 px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 rounded-md transition-colors">
                  <User className="h-4 w-4" />
                  View Profile
                </DropdownMenuItem>
                <DropdownMenuItem className="flex items-center gap-2 px-3 py-2 text-sm cursor-pointer hover:bg-gray-100 rounded-md transition-colors">
                  <Settings className="h-4 w-4" />
                  Account Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator className="my-1 h-px bg-gray-200" />
                <DropdownMenuItem className="flex items-center gap-2 px-3 py-2 text-sm cursor-pointer hover:bg-red-50 hover:text-red-600 rounded-md transition-colors">
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
    )
  }