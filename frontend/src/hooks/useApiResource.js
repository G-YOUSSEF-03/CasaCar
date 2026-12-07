import { useEffect, useState } from 'react'
import { getApiError } from '../services/api'

const DEFAULT_INITIAL_DATA = []

function useApiResource(fetcher, initialData = DEFAULT_INITIAL_DATA) {
  const [data, setData] = useState(initialData)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function loadData() {
      setLoading(true)
      setError('')

      try {
        const result = await fetcher()

        if (active) {
          setData(result ?? initialData)
        }
      } catch (fetchError) {
        if (active) {
          setError(getApiError(fetchError))
          setData(initialData)
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadData()

    return () => {
      active = false
    }
  }, [fetcher, initialData])

  return { data, loading, error }
}

export default useApiResource
