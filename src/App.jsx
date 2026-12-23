import React from 'react'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import Home from './Components/Layout/Home'
import PrayerTimes from './Components/Prayer/PrayerTimes'
import Quiz from './Components/Quizes/Quiz'

// The old standalone pages now live as homepage sections; keep their URLs working.
const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/prayer-times', element: <PrayerTimes /> },
  { path: '/quizzes', element: <Quiz /> },
  { path: '/about-us', element: <Navigate to="/#foundation" replace /> },
  { path: '/courses', element: <Navigate to="/#programmes" replace /> },
  { path: '/courses/:id', element: <Navigate to="/#programmes" replace /> },
  { path: '/contact-us', element: <Navigate to="/#faq" replace /> },
  { path: '*', element: <Navigate to="/" replace /> },
])

const App = () => {
  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
