import { useEffect, useState } from 'react'

function readHashRoute() {
  return window.location.hash || ''
}

export function useHashRoute() {
  const [hashRoute, setHashRoute] = useState(readHashRoute)

  useEffect(() => {
    function handleHashChange() {
      const nextHashRoute = readHashRoute()

      setHashRoute(nextHashRoute)

      if (nextHashRoute.startsWith('#/')) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }

      if (nextHashRoute) {
        window.setTimeout(() => {
          document.querySelector(nextHashRoute)?.scrollIntoView({ behavior: 'smooth' })
        })
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return hashRoute
}
