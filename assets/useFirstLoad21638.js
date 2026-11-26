
!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="9daeb35a-2ada-5b9b-b986-7a851720946a")}catch(e){}}();
import{d as o,c as a,aa as r,H as i,f as l,j as c,k as d,q as t,C as m}from"./index21638.js";const u={key:0,class:"absolute inset-0 z-20 flex items-start justify-center pt-24 bg-surface-50/60"},f=o({__name:"LoadingOverlay",props:{loading:{type:Boolean}},setup(e){return(s,p)=>{const n=d("ProgressSpinner");return t(),a("div",{class:r(["relative",{"min-h-40":e.loading}])},[i(s.$slots,"default"),e.loading?(t(),a("div",u,[l(n,{style:{width:"2.5rem",height:"2.5rem"}})])):c("",!0)],2)}}});function _(...e){return m(()=>e.some(s=>s.isPending.value&&s.isLoading.value))}export{f as _,_ as u};

//# debugId=9daeb35a-2ada-5b9b-b986-7a851720946a
