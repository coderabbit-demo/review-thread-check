export function total(prices: number[]): number {
	return prices.reduce((sum, price) => sum + price, 0)
}

export function average(prices: number[]): number {
	return total(prices) / prices.length
}

export function highest(prices: number[]): number {
	return Math.max(...prices)
}

export function lowest(prices: number[]): number {
	return Math.min(...prices)
}
