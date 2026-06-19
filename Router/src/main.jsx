import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from "./App.jsx"
import About from "./components/About/About"
import Contact from "./components/Contact/Contact"
import Home from "./components/Home/Home";
import User from "./components/User/User";
import Github ,{githubInfoLoader} from "./components/Github/Github"
import './index.css'

import { createBrowserRouter, createRoutesFromElements, RouterProvider } from 'react-router-dom'
import { Route } from 'react-router-dom'
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App/>}>
<Route path='' element={<Home/>}/>
<Route path="About" element={<About/>}/>
<Route  path="Contact"element={<Contact/>}/>
<Route path='User/:id' element={<User/>}/>
<Route 
loader={githubInfoLoader}
path="Github" element={<Github/>}/>
    </Route>
  )
    
      
    
  
)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
