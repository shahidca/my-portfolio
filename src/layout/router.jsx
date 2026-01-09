import { createBrowserRouter } from "react-router";
import Root from "./Root";
import HomePage from "../Page/Home/HomePage";
import AboutPage from "../Page/About/AboutPage";
import ContactPage from "../Page/Contact/ContactPage";
import ErrorPage from "../Page/Error/ErrorPage";

 export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
        {
            index: true, element: <HomePage></HomePage>
        },
        {
          path: "/about", element: <AboutPage></AboutPage>
        },
        {
          path: "/contact", element: <ContactPage></ContactPage>
        }
    ]
  },
]);