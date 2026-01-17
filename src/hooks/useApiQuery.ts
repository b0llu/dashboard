import { useState, useEffect, useCallback } from "react"

interface UseApiQueryOptions<T> {
    queryFn: () => Promise<T>
    refetchInterval?: number
    simulateError?: boolean
}

interface UseApiQueryResult<T> {
    data: T | null
    isLoading: boolean
    isError: boolean
    error: Error | null
    refetch: () => void
}

export function useApiQuery<T>({ queryFn, refetchInterval, simulateError = false }: UseApiQueryOptions<T>): UseApiQueryResult<T> {
    const [data, setData] = useState<T | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [isError, setIsError] = useState(false)
    const [error, setError] = useState<Error | null>(null)

    const fetchData = useCallback(async () => {
        try {
            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 500))

            // Simulate random errors (5% chance)
            if (simulateError && Math.random() < 0.05) {
                throw new Error("API request failed. Please try again.")
            }

            const result = await queryFn()
            setData(result)
            setIsError(false)
            setError(null)
        } catch (err) {
            setIsError(true)
            setError(err instanceof Error ? err : new Error("Unknown error"))
        } finally {
            setIsLoading(false)
        }
    }, [queryFn, simulateError])

    const refetch = useCallback(() => {
        setIsLoading(true)
        fetchData()
    }, [fetchData])

    useEffect(() => {
        fetchData()

        if (refetchInterval) {
            const interval = setInterval(() => {
                fetchData()
            }, refetchInterval)
            return () => clearInterval(interval)
        }
    }, [fetchData, refetchInterval])

    return { data, isLoading, isError, error, refetch }
}
