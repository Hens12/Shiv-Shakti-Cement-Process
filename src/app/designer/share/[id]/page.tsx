'use client'

import { useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useConfiguratorStore } from '@/lib/configuration/store'

export default function SharePage() {
  const params = useParams()
  const router = useRouter()
  const deserialize = useConfiguratorStore(s => s.deserialize)

  useEffect(() => {
    const id = params.id as string
    if (id) {
      deserialize(id)
      router.push('/designer/compound-wall')
    }
  }, [params.id, deserialize, router])

  return (
    <div className="min-h-screen flex items-center justify-center bg-concrete-50">
      <div className="text-center">
        <div className="w-10 h-10 border-2 border-accent-blue border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm text-concrete-500">Loading configuration...</p>
      </div>
    </div>
  )
}
