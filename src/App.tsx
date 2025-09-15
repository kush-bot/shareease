import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'
import Login from './pages/ui/login.tsx'
import Dashboard from './pages/ui/dashboard.tsx';
import { SidebarProvider, SidebarTrigger } from "../src/components/ui/sidebar.tsx";
import { AppSidebar } from './pages/ui/app-sidebar.tsx';
import Breadcrumbs from './pages/components/CustomBreadCrumbs.tsx';
import Upload from './pages/ui/upload.tsx'


function App() {
  return (
    <div className='w-scren h-screen bg-white'>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/*" element={
            <SidebarProvider>
              <AppSidebar />
              <main className="flex flex-col flex-1  bg-white ">
                <div className='flex font-bold items-center gap-x-2'>
                <SidebarTrigger className='bg-white mt-7 fixed '/>
                {/* <MoreVertical/> */}
           
                <div className='fixed ml-7 top-0'>
                <Breadcrumbs /> 
                </div>
                </div>
                <div className="w-full h-full flex justify-center items-center">
                  <Routes>
                    
                    <Route path="/dash" element={<Dashboard />} />
                    <Route path="/upload" element={<Upload />} />

                  
                  </Routes>
                </div>
              </main>
            </SidebarProvider>
          } />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App