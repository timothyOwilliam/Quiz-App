import { useState } from 'react';
import { Routes, Route } from 'react-router'


//Components
import Welcome from './welcome.jsx';
import QuestionCard from './question-card.jsx';


function App() {
    return (
        <Routes>
            <Route path='/' element = {<Welcome/>} /> //Welcome page
            <Route path='/question-card' element = {<QuestionCard/>} /> //Question Card
            <Route path='*' element = {<h1>Oops! Page Not Found!</h1>}/>
        </Routes>

        //Handles the routing
    )

    // const [view, setView] = useState("welcome"); 

    
    // //change views
    // function renderPage(view, setView){
    //     switch(view){
    //         case 'QuestionCard':
    //             return <QuestionCard/>
    //         default :
    //             return <Welcome  onNext= {setView}/>
    //     }
    // }


    // return <>{renderPage(view, setView)}</>



}
export default App