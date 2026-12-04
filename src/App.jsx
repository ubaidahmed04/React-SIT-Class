import './App.css'
import HeroSection from './components/HeroSection'
import Navbar from './components/Navbar'

function App(params) {
  let myName = "Ahmed"
  let data ={
    name: "Ahmed",
    age: 19,
    course: "WMA"
  }
  return (
    <>
    <h1> Home Page </h1>
    <Navbar /> 
    <HeroSection/>
    

    <h1 style={ {color : 'red', backgroundColor: 'blue' }}> Name :  { data.name } </h1>
    <p className="heading"> Age : { data.age }</p>
    <h1>Course { data.course  } </h1>
     </>
  )
}
export default App 

