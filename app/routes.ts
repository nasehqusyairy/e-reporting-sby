import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
    layout('components/layouts/default.tsx', [
        index("routes/home.tsx"),
        route('/reports', "routes/reports/index.tsx"),
        route('/reports/:year', 'routes/reports/yearly.tsx'),
        route('/reports/:year/:categoryId', 'routes/reports/categorial.tsx'),
        route('/compare', 'routes/compare.tsx'),
    ]),
] satisfies RouteConfig;
