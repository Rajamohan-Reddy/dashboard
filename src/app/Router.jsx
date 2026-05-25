import {
    createBrowserRouter,
    RouterProvider,
} from "react-router-dom";

import AuthLayout from "../layouts/AuthLayout";
import DashboardLayout from "../layouts/DashboardLayout";

import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";
import ForgotPassword from "../pages/auth/ForgotPassword";

import DashboardHome from "../pages/dashboard/DashboardHome";
import TasksPage from "../pages/tasks/TasksPage";

import NotesPage from "../pages/notes/NotesPage";

import AIHelperPage from "../pages/ai-helper/AIHelperPage";

import AnalyticsPage from "../pages/analytics/AnalyticsPage";
import CalendarPage from "../pages/calendar/CalendarPage";

import SettingsPage from "../pages/settings/SettingsPage";

const router = createBrowserRouter([
    {
        path: "/",
        element: <AuthLayout />,

        children: [
            {
                index: true,
                element: <Login />,
            },

            {
                path: "signup",
                element: <Signup />,
            },

            {
                path: "forgot-password",
                element: <ForgotPassword />,
            },
        ],
    },

    {
        path: "/dashboard",
        element: <DashboardLayout />,

        children: [
            {
                index: true,
                element: <DashboardHome />,
            },
            {
                path: "tasks",
                element: <TasksPage />,
            },
            {
                path: "notes",
                element: <NotesPage />,
            },


            {
                path: "ai-helper",
                element: <AIHelperPage />,
            },
            {
                path: "analytics",
                element: <AnalyticsPage />,
            },
            {
  path: "calendar",
  element: <CalendarPage />,
},

{
  path: "settings",
  element: <SettingsPage />,
},
        ],
    },
]);

function Router() {
    return <RouterProvider router={router} />;
}

export default Router;