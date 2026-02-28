import { defineEventHandler } from '#imports'
import { prisma } from '#server/lib/prisma'
import cipher from '#server/service/cipher'
export default defineEventHandler(async (event) => {
    const { name, lastname, surname, phone, room, homeId, password } = await readBody(event)

    try {
        const r = await prisma.user.create({
           data: {
               name,
               lastname,
               surname,
               password: cipher.getHash(password),
               phone,
               room,
               homeId: Number(homeId)
           }
        })

        return { success: true, data: r }
    } catch (e: any) {
        return { success: false, error: e.message }
    }
})
