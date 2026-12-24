import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
  layout("layouts/AppLayout.tsx", [
    index("pages/HomePage/index.tsx"),

    layout("layouts/PrivateLayout.tsx", [
      route("/create", "pages/CreateFormPage.tsx"),
      route("/forms", "pages/ListFormPage/index.tsx"),
    ]),
    route("/form/:code", "pages/ViewFormPage.tsx"),
    route("*", "pages/NotFoundPage.tsx")
  ])
] satisfies RouteConfig;
