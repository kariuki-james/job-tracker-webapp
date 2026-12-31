require('dotenv').config({ quiet: true })
const connectDB = require('./db/connect')
const User = require('./models/User')

const DEMO_USER_ID = '66bc930cfaa7b4bdd80f6df3'

const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI)
    await User.deleteOne({
      $or: [{ email: 'testUser@test.com' }, { _id: DEMO_USER_ID }],
    })
    const user = await User.create({
      _id: DEMO_USER_ID,
      name: 'testUser',
      lastname: 'user',
      email: 'testUser@test.com',
      password: 'secret',
      location: 'demo-location',
    })
    console.log('Created demo user:', user._id.toString())
    process.exit(0)
  } catch (error) {
    console.error(error)
    process.exit(1)
  }
}

start()
