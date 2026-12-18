import {app} from './app'
import {env} from './config/env'
import { connectDatabase } from './config/database'
import { testRedisConnection } from './extra/cache';


async function start ():
Promise<void>{
    await testRedisConnection()
    await connectDatabase(env.MONGO_URI);
    app.listen(env.PORT, ()=>{
        console.log(`Server running on http://localhost:${env.PORT}/api/health`)
    })
}
    start().catch((error)=>{
        console.error('Could not start the server:', error)
        process.exit(1)
    })

