

// import { createUserWithEmailAndPassword } from 'firebase/auth';
import React, { use } from 'react';
import { Link } from 'react-router';
// import { auth } from '../../firebase/firebase.init';
import { AuthContext } from '../../context/AuthContext/AuthContext';




const Register = () => {
    
    const {createUser} =use(AuthContext)
    // console.log('in the register', authInfo)

    const handleRegister = (event) => {
        event.preventDefault()
        const email =event.target.email.value;
        const password = event.target.password.value;
        createUser(email, password)
        .then(result => {
            console.log(result.user)
        })
        .catch(error => {
            console.log(error.message)
        })
        

    }

    // const handleRegister = (event) => {
    //     event.preventDefault()
    //     const email = event.target.email.value
    //     const password = event.target.password.value
    //     console.log(email, password)
    //     createUserWithEmailAndPassword(auth, email, password)
    //     .then(result => {
    //         console.log(result.user)
    //     })
    //     .catch(error => {
    //         console.log(error.message)
    //     })
    // }
    return (
        <div className="hero bg-base-200 min-h-screen">


            <div className="card hero-content bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <div className="card-body w-full">
                    <h1 className="text-3xl font-bold">Register now!</h1>
                    <form onSubmit={handleRegister} >
                        <fieldset className="fieldset">
                            <label className="label">Email</label>
                            <input type="email" name='email' className="input" placeholder="Email" />
                            <label className="label">Password</label>
                            <input type="password" name='password' className="input" placeholder="Password" />
                            <div><a className="link link-hover">Forgot password?</a></div>
                            <button className="btn btn-neutral mt-4">Register</button>
                            <div>
                                <p>Create your new account <Link to="/login" className='text-blue-400 '>Login</Link></p>
                            </div>
                        </fieldset>
                    </form>
                </div>
            </div>

        </div>
    );
};

export default Register;