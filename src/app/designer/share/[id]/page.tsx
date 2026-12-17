'use client'

import { useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useConfiguratorStore } from '@/lib/configuration/store'
import CompoundWallLoader from '@/components/ui/CompoundWallLoader'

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
    <CompoundWallLoader
      fullscreen
      title="Loading Shared Compound Wall..."
      subtitle="Restoring configuration & 3D preview"
    />
  )
}
