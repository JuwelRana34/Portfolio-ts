import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/login')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
      <nav className="flex gap-2 bg-indigo-100 p-2 rounded-md mb-4">
        nav LOGIN
      </nav>

      <Outlet />
    </div>
  )
}
