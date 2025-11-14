
import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import Onboarding from "../pages/onboarding/page";
import Dashboard from "../pages/dashboard/page";
import SymptomChecker from "../pages/symptom-checker/page";
import Appointments from "../pages/appointments/page";
import BookAppointment from "../pages/appointments/book/page";
import HealthTracking from "../pages/tracking/page";
import Profile from "../pages/profile/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Onboarding />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
  {
    path: "/appointments",
    element: <Appointments />,
  },
  {
    path: "/appointments/book",
    element: <BookAppointment />,
  },
  {
    path: "/tracking",
    element: <HealthTracking />,
  },
  {
    path: "/profile",
    element: <Profile />,
  },
  {
    path: "/symptom-checker",
    element: <SymptomChecker />,
  },
  {
    path: "/home",
    element: <Home />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
