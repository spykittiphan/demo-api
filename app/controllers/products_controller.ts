import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import vine from '@vinejs/vine'

export default class ProductsController {

     async getProducts({ }: HttpContext) {
        try {
            const products = await db.query().from('products')
            return products

        } catch (error) {
            return error
        }
    }

    async addProduct({ request, auth }: HttpContext) {
        const data = request.only(['name'])
        const schema = vine.object({
            name: vine.string(),
        })
        const validator = vine.compile(schema)
        const payload = await validator.validate(data)
        try {
            await db.table('products').insert({
                name: payload.name,
                created_at: new Date(),
                created_by: auth.user?.id
            })
            return {
                ok: true,
            }
        } catch (error) {
            return error
        }
    }

}