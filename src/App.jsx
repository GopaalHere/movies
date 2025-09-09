import { Route, Routes,Link } from "react-router"
import Movies from "./Movies"
import "./app.css"
import MoviePage from "./MoviePage"

function App(){
  return(
    <>
    <Routes>
      <Route path="/movies/:id" element={<MoviePage/>}/>
      <Route path="/" element={<Movies/>}/>
    </Routes>
    
    </>
  )
}


export default App