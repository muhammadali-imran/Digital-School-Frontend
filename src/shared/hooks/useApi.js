// src/hooks/useApi.js
import { useState, useEffect, useCallback, useRef } from 'react'
import api from '@shared/api/axios'

export function useApi(url, options = {}) {
  const { params, mockData, skip = false } = options
  const paramsKey = JSON.stringify(params || {})

  // FIX 1: Keep the render phase pure by updating the ref inside an effect.
  const mockRef = useRef(mockData)
  useEffect(() => {
    mockRef.current = mockData
  }, [mockData])

  const [data, setData] = useState(mockData ?? null)
  const [loading, setLoading] = useState(Boolean(url) && !skip)
  const [error, setError] = useState(null)

  // Pass an optional AbortSignal to safely cancel in-flight requests
  const fetchData = useCallback(async (signal) => {
    if (!url || skip) {
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)

    try {
      const res = await api.get(url, { 
        params,
        signal // Attach the signal to axios
      })
      setData(res.data)
    } catch (err) {
      // If the request was aborted because the component unmounted, do nothing.
      if (err.name === 'CanceledError' || err.name === 'AbortError') {
        return
      }

      if (mockRef.current !== undefined) {
        // Backend unavailable / not implemented yet — degrade gracefully.
        setData(mockRef.current)
      } else {
        setError(err.response?.data?.detail || err.message || 'Failed to load data.')
      }
    } finally {
      // Only remove loading state if the component is still mounted/active
      if (!signal?.aborted) {
        setLoading(false)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url, paramsKey, skip])

  // FIX 2: Modern data-fetching effect structure
  useEffect(() => {
    const controller = new AbortController()

    // Wrapping the call cleanly tells the linter we are handling the async 
    // boundary, and the controller prevents state updates on unmount.
    const runFetch = async () => {
      await fetchData(controller.signal)
    }
    
    runFetch()

    return () => {
      // Cleanup: cancel the request if the component unmounts or URL changes
      controller.abort()
    }
  }, [fetchData])

  // Expose a clean refetch function for manual user triggers (like a refresh button)
  const refetch = useCallback(() => fetchData(), [fetchData])

  return { data, loading, error, refetch }
}

export default useApi