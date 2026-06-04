import EmptyState from '../components/EmptyState.jsx'

export default function NotFoundPage() {
  return (
    <div className="px-4 py-16">
      <EmptyState title="Page not found" message="The page you requested is unavailable or has moved." />
    </div>
  )
}
