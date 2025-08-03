// import { configureStore} from "@reduxjs/toolkit"
// import rootRedcuer from "./rootRedcuer"
// import { authApi } from "../features/api/authApi"
// import { courseApi } from "@/features/api/courseApi";
// import { purchaseApi } from "@/features/api/purchaseApi";

// export const appStore = configureStore({
//     reducer:rootRedcuer, 
//     // Aba yesma Middleware pani provide garnu parcha. RTK query kaam gardaina if Middleware is not providede
//     middleware:(defaultMiddleware)=>
//         defaultMiddleware().concat(authApi.middleware,courseApi.middleware, purchaseApi.middleware)
    
// });

// const initializeApp = async() =>{
//     await appStore.dispatch(authApi.endpoints.loadUser.initiate({},{forceRefetch: true}))
// }
// initializeApp();


import {configureStore} from "@reduxjs/toolkit" 
import rootRedcuer from "./rootRedcuer";
import { authApi } from "@/features/api/authApi";
import { courseApi } from "@/features/api/courseApi";
import { purchaseApi } from "@/features/api/purchaseApi";
import { courseProgressApi } from "@/features/api/courseProgressApi";

export const appStore = configureStore({
    reducer: rootRedcuer,
    middleware:(defaultMiddleware) => defaultMiddleware().concat(authApi.middleware, courseApi.middleware, purchaseApi.middleware, courseProgressApi.middleware)
});

const initializeApp = async () => {
    await appStore.dispatch(authApi.endpoints.loadUser.initiate({},{forceRefetch:true}))
}
initializeApp();