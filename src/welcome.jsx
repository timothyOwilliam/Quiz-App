import './index.css';


function Welcome({onNext}){

    return (
        <>
            <div className='welcome'>
                <h1>Welcome To Quiz-App</h1>
                <h2>Get started with JavaScript questions</h2>     
            </div>

            <div className='start-button'>
                <button onClick={() => {onNext("QuestionCard")}}>Start</button>    
            </div>
        </>
    );

}

export default Welcome;