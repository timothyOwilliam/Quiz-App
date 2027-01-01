import './index.css';
import { Link } from 'react-router';


function Welcome(){

    return (
        <>
            <div className='welcome'>
                <h1>Welcome To Quiz-App</h1>
                <h2>Get started with JavaScript questions</h2>     
            </div>

            <div className='start-button'>
                <button><Link to= '/question-card'>Start</Link></button>
                    
            </div>
        </>
    );

}

export default Welcome;