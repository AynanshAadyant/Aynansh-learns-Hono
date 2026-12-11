import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => {
  return c.json( {
    success : true,
    message : "This is a hono project"
  })
})

export default app
