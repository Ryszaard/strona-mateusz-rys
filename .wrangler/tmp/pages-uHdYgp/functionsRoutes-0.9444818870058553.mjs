import { onRequest as __api_crm___path___js_onRequest } from "/home/claude/strona-mateusz-rys/functions/api/crm/[[path]].js"
import { onRequestPost as __api_czat_js_onRequestPost } from "/home/claude/strona-mateusz-rys/functions/api/czat.js"
import { onRequestGet as __api_opinie_js_onRequestGet } from "/home/claude/strona-mateusz-rys/functions/api/opinie.js"
import { onRequestPost as __api_opinie_js_onRequestPost } from "/home/claude/strona-mateusz-rys/functions/api/opinie.js"
import { onRequestPost as __api_zamowienie_js_onRequestPost } from "/home/claude/strona-mateusz-rys/functions/api/zamowienie.js"
import { onRequest as __api_czat_js_onRequest } from "/home/claude/strona-mateusz-rys/functions/api/czat.js"
import { onRequest as __api_opinie_js_onRequest } from "/home/claude/strona-mateusz-rys/functions/api/opinie.js"
import { onRequest as __api_zamowienie_js_onRequest } from "/home/claude/strona-mateusz-rys/functions/api/zamowienie.js"
import { onRequest as ___middleware_js_onRequest } from "/home/claude/strona-mateusz-rys/functions/_middleware.js"

export const routes = [
    {
      routePath: "/api/crm/:path*",
      mountPath: "/api/crm",
      method: "",
      middlewares: [],
      modules: [__api_crm___path___js_onRequest],
    },
  {
      routePath: "/api/czat",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_czat_js_onRequestPost],
    },
  {
      routePath: "/api/opinie",
      mountPath: "/api",
      method: "GET",
      middlewares: [],
      modules: [__api_opinie_js_onRequestGet],
    },
  {
      routePath: "/api/opinie",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_opinie_js_onRequestPost],
    },
  {
      routePath: "/api/zamowienie",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_zamowienie_js_onRequestPost],
    },
  {
      routePath: "/api/czat",
      mountPath: "/api",
      method: "",
      middlewares: [],
      modules: [__api_czat_js_onRequest],
    },
  {
      routePath: "/api/opinie",
      mountPath: "/api",
      method: "",
      middlewares: [],
      modules: [__api_opinie_js_onRequest],
    },
  {
      routePath: "/api/zamowienie",
      mountPath: "/api",
      method: "",
      middlewares: [],
      modules: [__api_zamowienie_js_onRequest],
    },
  {
      routePath: "/",
      mountPath: "/",
      method: "",
      middlewares: [___middleware_js_onRequest],
      modules: [],
    },
  ]