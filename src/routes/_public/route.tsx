import { Navbar } from '#/components/ui/Shared/navbar'
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/_public')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="min-h-screen animated-gradient ">
      <Navbar />
      <div>
        <Outlet />
      </div>
    </div>
  )
}
