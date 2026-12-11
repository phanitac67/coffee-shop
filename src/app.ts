
import { initialMenu } from './coffee.ts'
import type { Coffee } from './coffee.ts'
import { CoffeeMenu } from './coffee-menu.ts'

import {
  addCoffee,
  averagePrice,
  findCoffee,
  listAvailable,
  orderTotal,
  removeCoffee,
} from './menu-functions.ts'

// ฟังก์ชันแสดงเมนู
function showMenu(menu: Coffee[]): void {
  for (const c of menu) {
    const status = c.available ? '' : ' (หมด)'

    console.log(
      `  ${c.id}. ${c.name.padEnd(12)} ${c.type.padEnd(6)} ${c.price} บาท${status}`
    )
  }
}

// ฟังก์ชันสั่งซื้อ
function showOrder(menu: Coffee[], ids: number[]): void {
  try {
    const total = orderTotal(menu, ids)
    console.log(`ออร์เดอร์ [${ids.join(', ')}]: ${total} บาท`)
  } catch (error) {
    const message =
      error instanceof Error ? error.message : String(error)

    console.log(`ออร์เดอร์ [${ids.join(', ')}]: ไม่สำเร็จ - ${message}`)
  }
}

// เมนู Matcha สำหรับทดสอบ
const matcha: Coffee = {
  id: 6,
  name: 'Matcha',
  price: 75,
  type: 'frappe',
  available: true,
}

// ==========================================
// ส่วนที่ 1: ทดสอบฟังก์ชัน
// ==========================================

console.log('===== ส่วนที่ 1: ฟังก์ชัน =====')

const menuCopy: Coffee[] = [...initialMenu]

console.log('เมนูที่พร้อมขาย:')
showMenu(listAvailable(menuCopy))

console.log('ค้นหา id 2:', findCoffee(menuCopy, 2)?.name ?? 'ไม่พบ')
console.log('ค้นหา id 9:', findCoffee(menuCopy, 9)?.name ?? 'ไม่พบ')

showOrder(menuCopy, [1, 2, 2])
showOrder(menuCopy, [3])
showOrder(menuCopy, [9])

// เพิ่ม Matcha
try {
  addCoffee(menuCopy, matcha)
  console.log('เพิ่ม Matcha: สำเร็จ')
} catch (error) {
  console.log(
    'เพิ่ม Matcha: ไม่สำเร็จ -',
    error instanceof Error ? error.message : String(error)
  )
}

// เพิ่ม Matcha ซ้ำ
try {
  addCoffee(menuCopy, matcha)
  console.log('เพิ่ม Matcha ซ้ำ: สำเร็จ')
} catch (error) {
  console.log(
    'เพิ่ม Matcha ซ้ำ: ไม่สำเร็จ -',
    error instanceof Error ? error.message : String(error)
  )
}

// ลบเมนู
const deleteFirst = removeCoffee(menuCopy, 1)
const deleteAgain = removeCoffee(menuCopy, 1)

console.log(
  `ลบ id 1: ${deleteFirst} | ลบ id 1 ซ้ำ: ${deleteAgain}`
)

// แสดงเมนูทั้งหมด
console.log('เมนูทั้งหมดหลังเพิ่ม/ลบ:')
showMenu(menuCopy)

console.log(
  'ราคาเฉลี่ย:',
  averagePrice(menuCopy).toFixed(2),
  'บาท'
)

// ==========================================
// ส่วนที่ 2: คลาส CoffeeMenu
// ==========================================

console.log('\n===== ส่วนที่ 2: คลาส CoffeeMenu =====')

const coffeeMenu = new CoffeeMenu(initialMenu)

console.log('เมนูที่พร้อมขาย:')
showMenu(coffeeMenu.listAvailable())

// แสดงเมนูแบบเย็น
console.log('เมนูแบบเย็น:')
showMenu(coffeeMenu.listByType('iced'))

// ค้นหาเมนู
console.log(
  'ค้นหา id 4:',
  coffeeMenu.findById(4)?.name ?? 'ไม่พบ'
)

console.log(
  'ค้นหา id 9:',
  coffeeMenu.findById(9)?.name ?? 'ไม่พบ'
)

// สั่งซื้อ
showOrderClass(coffeeMenu, [2, 4, 4])
showOrderClass(coffeeMenu, [3, 9])

// เพิ่ม Matcha
try {
  coffeeMenu.add(matcha)
  console.log('เพิ่ม Matcha: สำเร็จ')
  console.log(`มี ${coffeeMenu.count} เมนู`)
} catch (error) {
  console.log(
    'เพิ่ม Matcha: ไม่สำเร็จ -',
    error instanceof Error ? error.message : String(error)
  )
}

// เพิ่ม Matcha ซ้ำ
try {
  coffeeMenu.add(matcha)
  console.log('เพิ่ม Matcha ซ้ำ: สำเร็จ')
} catch (error) {
  console.log(
    'เพิ่ม Matcha ซ้ำ: ไม่สำเร็จ -',
    error instanceof Error ? error.message : String(error)
  )
}

// ลบเมนู Mocha
const removeFirst = coffeeMenu.remove(3)
const removeAgain = coffeeMenu.remove(3)

console.log(
  `ลบ id 3: ${removeFirst} | ลบ id 3 ซ้ำ: ${removeAgain} | เหลือ ${coffeeMenu.count} เมนู`
)

// ราคาเฉลี่ย
console.log(
  'ราคาเฉลี่ย:',
  coffeeMenu.averagePrice().toFixed(2),
  'บาท'
)

// ตรวจสอบเมนูต้นฉบับ
console.log(
  `initialMenu ยังมี ${initialMenu.length} เมนู (ไม่ถูกแก้ไข)`
)

// ฟังก์ชันสั่งซื้อผ่านคลาส
function showOrderClass(
  menu: CoffeeMenu,
  ids: number[]
): void {
  try {
    const total = menu.orderTotal(ids)
    console.log(`ออร์เดอร์ [${ids.join(', ')}]: ${total} บาท`)
  } catch (error) {
    const message =
      error instanceof Error ? error.message : String(error)

    console.log(`ออร์เดอร์ [${ids.join(', ')}]: ไม่สำเร็จ - ${message}`)
  }
}
