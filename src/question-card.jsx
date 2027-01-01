import './index.css';

function QuestionCard(){

    

    return(
        <>
            <div className='question-choices-container'>
                <div className='question-card'>
                    <p className='question'>What is a variable?</p>
                </div>

                <div className= 'choices-container'>
                    <button className='choice-A'>A value in javascript</button>
                    <button className='choice-B'>A storage container</button>
                    <button className='choice-C'>A number</button>
                    <button className='choice-D'>An identity of a value stores in it</button>
                </div>
            </div>
            
        </>
        
    )
}


export default QuestionCard;