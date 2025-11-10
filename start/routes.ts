/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/
import router from '@adonisjs/core/services/router'
import { middleware } from '#start/kernel'
//import db from '@adonisjs/lucid/services/db'
import vine from '@vinejs/vine'
import User from '#models/user'

const ProductController = () => import('#controllers/products_controller')

router.get('/', async () => {
  return {
    hello: 'world',
  }
})

router.get('/auth/token', async ({ request, response }) => {

  const data = request.only(['email'])
  const schema = vine.object({
    email: vine.string().email(),
  })
  const validator = vine.compile(schema)
  const payload = await validator.validate(data)

  try {
    const user = await User.query().where('email', payload.email).first()

    if(!user){
      return response.unauthorized()
    }

    const token = await User.accessTokens.create(user)
    return {
      ok: true,
      type: 'bearer',
      token: token.value!.release(),
      expiresAt: token.expiresAt
    }

  } catch (error) {
    return error
  }

})


router
  .group(() => {

    /// add

    router.get('get-products', [ProductController, 'getProducts'])
    router.post('add-product', [ProductController, 'addProduct'])

    // router.post('/add-product', async () => {
    //   //return auth.user
    //   return {
    //     ok: true,
    //     messages: 'add-product'
    //   }
    // })

    /// update
    router.post('/update-product', async ({ }) => {
      return {
        ok: true,
        messages: 'update-product'
      }
    })

    /// delete
    router.post('/delete-product', async ({ }) => {
      return {
        ok: true,
        messages: 'delete-product'
      }
    })


  })
  .use(
    middleware.auth({
      guards: ['api'],
    })
  )
  .prefix('/api/v1/')
