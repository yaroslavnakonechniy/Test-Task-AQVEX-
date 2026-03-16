
import { createBrowserRouter } from "react-router-dom";
import { LayoutPage } from "../layouts/layout";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: LayoutPage,
    }
]);
