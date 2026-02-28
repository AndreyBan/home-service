import { defineEventHandler } from '#imports'
import { prisma } from '#server/lib/prisma'

export default defineEventHandler ( async () => {
    try {
        const r = await prisma.home.findMany()
        const result = r.map(el => {
            return { address: `${el.street} ${el.number} ${el.housing ? 'к.' + el.housing : '' }`, id: el.id }
        })

        return { success: true, data: result }
    } catch (e: any) {
        return { success: false, error: e.message }
    }
})