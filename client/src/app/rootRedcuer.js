// import { combineReducers } from "@reduxjs/toolkit";
// import authReducer from "../features/authSlice";
// import { authApi } from "../features/api/authApi";
// import { courseApi } from "@/features/api/courseApi";
// import { purchaseApi } from "@/features/api/purchaseApi";

// const rootRedcuer = combineReducers({
//     // Mathi combineReducers use gareko kina vaney Multiple reducer haru auna sakcha
    
//     [authApi.reducerPath]: authApi.reducer,
//     [courseApi.reducerPath]: courseApi.reducer,
//     [purchaseApi.reducerPath]:purchaseApi.reducer,
//      auth:authReducer
// });

// export default rootRedcuer;

import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "../features/authSlice"; 
import { authApi } from "@/features/api/authApi";
import { courseApi } from "@/features/api/courseApi";
import { purchaseApi } from "@/features/api/purchaseApi";
import { courseProgressApi } from "@/features/api/courseProgressApi";

const rootRedcuer = combineReducers({
    [authApi.reducerPath]:authApi.reducer,
    [courseApi.reducerPath]:courseApi.reducer,
    [purchaseApi.reducerPath]:purchaseApi.reducer,
    [courseProgressApi.reducerPath]:courseProgressApi.reducer,
    auth:authReducer, 
});
export default rootRedcuer;