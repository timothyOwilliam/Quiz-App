import { useState } from 'react';

//Components
import Welcome from './welcome.jsx';
import QuestionCard from './question-card.jsx';


function App() {

    const [view, setView] = useState("welcome"); 

    
    //change views
    function renderPage(view, setView){
        switch(view){
            case 'QuestionCard':
                return <QuestionCard/>
            default :
                return <Welcome  onNext= {setView}/>
        }
    }


    return <>{renderPage(view, setView)}</>



}
export default App