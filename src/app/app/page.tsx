import type { Metadata } from 'next'
import { Separator } from '@/components/ui/separator'
import { SidebarTrigger } from '@/components/ui/sidebar'
import Dashboard from "@/components/ui/dashboard"

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Dashboard',
}

const App = () => {
  return (
    <div>
      <h1>Welcome to the App</h1>
      {/* Call the Dashboard component here */}
      <Dashboard />
    </div>
  );
};

export default App;