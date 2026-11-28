import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/login/$id/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/login/$id/"!</div>
}
