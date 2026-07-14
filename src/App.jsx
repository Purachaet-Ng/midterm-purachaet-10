import { ToastContainer } from "react-toastify"
import router from "./router"
import { RouterProvider } from "react-router"

function App() {


  return (
    <>
      {/* App */}
      <ToastContainer position="bottom-right"/>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
