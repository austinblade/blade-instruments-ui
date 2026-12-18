import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/foundations/')({
  beforeLoad: () => {
    throw redirect({ to: '/foundations/$slug', params: { slug: 'principles' } })
  },
})
