
export const generateTimeSeries = (points: number, startVal: number, volatility: number) => {
    let current = startVal
    return Array.from({ length: points }, (_, i) => {
        const change = (Math.random() - 0.5) * volatility
        current += change
        return {
            time: `d${i + 1}`,
            value: Math.max(0, parseFloat(current.toFixed(2)))
        }
    })
}

export const generateCategoricalData = (categories: string[], min: number, max: number) => {
    return categories.map(cat => ({
        name: cat,
        value: Math.floor(Math.random() * (max - min + 1)) + min
    }))
}

export const generateStockData = (points: number) => generateTimeSeries(points, 4500, 200)

export const generateInventoryData = () => {
    const items = ["Electronics", "Furniture", "Clothing", "Toys", "Groceries", "Automotive", "Garden"]
    return items.map(cat => ({
        category: cat,
        stock: Math.floor(Math.random() * 500),
        capacity: 500
    }))
}

export const generateTrafficData = (days: number) => {
    return Array.from({ length: days }, (_, i) => ({
        date: `Day ${i + 1}`,
        visitors: Math.floor(Math.random() * 1000) + 500,
        clicks: Math.floor(Math.random() * 800) + 200
    }))
}
