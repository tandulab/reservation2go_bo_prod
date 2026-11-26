
!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="00c0a247-04c4-5b31-8ee4-e1a640c22a49")}catch(e){}}();
import{a5 as s}from"./index21638.js";class c{static async fetchUsers(t){return await s.get("/users",{params:t})}static async fetchUserDetail(t){return await s.get(`/users/${t}`)}static async createUser(t){return await s.post("/users",t)}static async updateUser(t,a){return await s.patch(`/users/${t}`,a)}}export{c as U};

//# debugId=00c0a247-04c4-5b31-8ee4-e1a640c22a49
