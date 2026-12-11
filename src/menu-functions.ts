import type { Coffee, CoffeeType } from './coffee.ts'

export function listAvailable(menu: Coffee[]): Coffee[] {
  return menu.filter((c) => c.available)
}

export function findCoffee(menu: Coffee[], id: number): Coffee | undefined {
  return menu.find((c) => c.id === id)
}

export function orderTotal(menu: Coffee[], ids: number[]): number {
  let total = 0
  for (const id of ids) {
    const coffee = findCoffee(menu, id)
    if (!coffee) {
      throw new Error(`ไม่พบเมนูรหัส ${id}`)
    }
    if (!coffee.available) {
      throw new Error(`เมนู ${coffee.name} (รหัส ${id}) ไม่พร้อมขาย`)
    }
    total += coffee.price
  }
  return total
}

export function addCoffee(menu: Coffee[], coffee: Coffee): void {
  if (findCoffee(menu, coffee.id)) {
    throw new Error(`รหัสเมนู ${coffee.id} มีอยู่แล้ว`)
  }
  menu.push(coffee)
}

export function removeCoffee(menu: Coffee[], id: number): boolean {
  const index = menu.findIndex((c) => c.id === id)
  if (index === -1) return false
  menu.splice(index, 1)
  return true
}

export function averagePrice(menu: Coffee[]): number {
  if (menu.length === 0) return 0
  const sum = menu.reduce((total, c) => total + c.price, 0)
  return sum / menu.length
}

export function listByPriceRange(menu: Coffee[], min: number, max: number): Coffee[] {
  return menu.filter((c) => c.price >= min && c.price <= max)
}

export function countByType(menu: Coffee[]): Record<CoffeeType, number> {
  const counts: Record<CoffeeType, number> = { hot: 0, iced: 0, frappe: 0 }
  for (const c of menu) {
    counts[c.type]++
  }
  return counts
}
