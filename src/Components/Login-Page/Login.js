import './Login.css';
import React, { useEffect, useState } from 'react';
import Logo from '../../Assets/web-logo.png'
import Main from '../Dashboard/Main/Main.js'

function Login() {

    const ACCOUNTS = JSON.parse(localStorage.getItem('user-accounts')) || [];
    const ACCOUNTS_DATA = JSON.parse(localStorage.getItem('user-accounts-data')) || [];

    const [userInput, setUserInput] = useState({
        username: '',
        password: '',
        firstName: '',
        lastName: '',
        emailAddress: '',
        gender: ''
    });

    const [register, setRegister] = useState({
        loginText: 'Login',
        loginDesc: 'Please enter your username and password.',
        registerText: 'Don\'t have an account?',
        spanText: 'Sign up!',
        inputOpacity: 0,
        inputVisiblity: 'hidden',
        inputDisplay: 'none',
        isRegister: false
    });

    const [passwordType, setPasswordType] = useState('password');

    const [loader, setLoader] = useState({
        loaderVisiblity: 'hidden',
        loaderOpacity: 0
    });

    const [errorMsg, setErrorMsg] = useState('')

    const [messageBox, setMessageBox] = useState({
        textBoxOpacity: 0,
        textBoxVisiblity: 'hidden'
    });

    const [loggedIn, setLoggedIn] = useState(localStorage.getItem('login-status') || false);

    useEffect(() => {
        const isLoggedIn = localStorage.getItem('login-status');

        if(isLoggedIn === 'true') {
            const getUser = localStorage.getItem('user-logged')
            
            setUserInput({...userInput, username: getUser})
            setLoggedIn(true)
        }
    }, [loggedIn])

    const toggleInputs = () => {
        setRegister({
            loginText: register.loginText === 'Login' ? 'Register' : 'Login',
            loginDesc: register.loginDesc === 'Please enter your username and password.' ? 'Please fill-out the following.' : 'Please enter your username and password.',
            registerText: register.registerText === 'Don\'t have an account?' ? 'Already have an account?' : 'Don\'t have an account?',
            spanText: register.spanText === 'Sign up!' ? 'Login!' : 'Sign up!',
            inputOpacity: register.inputOpacity === 0 ? 1 : 0,
            inputVisiblity: register.inputVisiblity === 'hidden' ? 'visible' : 'hidden',
            inputDisplay: register.inputDisplay === 'none' ? 'flex' : 'none',
            isRegister: register.isRegister === false ? true : false
        });

        setUserInput({
            username: localStorage.getItem('user-logged') || '',
            password: '',
            firstName: '',
            lastName: '',
            emailAddress: '',
            gender: ''
        });
    }

    const togglePasswordType = () => {
        setPasswordType(passwordType === 'password' ? 'text' : 'password');
    }

    const handleLogin = (e) => {
        e.preventDefault();

        if(userInput.username.trim() !== '' && userInput.password.trim() !== '') {
            setLoader({
                loaderVisiblity: 'visible',
                loaderOpacity: 1
            });

            setTimeout(() => {
                setLoader({
                    loaderVisiblity: 'hidden',
                    loaderOpacity: 0
                });

                const findAccount = ACCOUNTS.some((user) => {
                    return user.username === userInput.username && user.password === userInput.password
                });

                if(findAccount) {
                    setLoggedIn(true);
                    localStorage.setItem('login-status', 'true')
                    localStorage.setItem('user-logged', userInput.username)
                }

                else {
                    setErrorMsg('Invalid username or password!');
                    setUserInput({...userInput, username: '', password: ''});
                }

                setTimeout(() => {
                    setErrorMsg('');
                }, 3000)
            }, 3000)
        }          
    }

    const handleRegister = (e) => {
        e.preventDefault();

        if(userInput.username.trim() !== '' && userInput.password.trim() !== '' && userInput.firstName.trim() !== '' && userInput.lastName.trim() !== '' && userInput.emailAddress.trim() !== '' && userInput.gender.trim() !== '') {
            setLoader({
                loaderVisiblity: 'visible',
                loaderOpacity: 1
            });

            setTimeout(() => {
                setLoader({
                    loaderVisiblity: 'hidden',
                    loaderOpacity: 0
                });

                const verifyAccount = ACCOUNTS_DATA.some((user) => {
                    return user.username === userInput.username;
                });

                if(verifyAccount) {
                    setErrorMsg('Username already taken! Please try again!');
                    setUserInput({...userInput, username: ''});

                    setTimeout(() => {
                        setErrorMsg('');
                    }, 3000);
                }
                
                else {
                    const newUser = {
                        username: userInput.username,
                        password: userInput.password
                    };

                    const newUserData = {
                        username: userInput.username,
                        firstName: userInput.firstName,
                        lastName: userInput.lastName,
                        emailAddress: userInput.emailAddress,
                        gender: userInput.gender
                    };

                    const UPDATED_ACCOUNTS = [...ACCOUNTS, newUser];
                    const UPDATED_ACCOUNTS_DATA = [...ACCOUNTS_DATA, newUserData];

                    localStorage.setItem('user-accounts', JSON.stringify(UPDATED_ACCOUNTS));
                    localStorage.setItem('user-accounts-data', JSON.stringify(UPDATED_ACCOUNTS_DATA));

                    setMessageBox({
                        textBoxOpacity: 1,
                        textBoxVisiblity: 'visible'
                    });

                    setTimeout(() => {
                        setMessageBox({
                            textBoxOpacity: 0,
                            textBoxVisiblity: 'hidden'
                        });
                    }, 2500);

                    toggleInputs();
                }
            }, 3000);
        }
    }  

    return(
        <>
            {!loggedIn ? (<>
            <div className='loader' style={{ visibility: loader.loaderVisiblity, opacity: loader.loaderOpacity }}>
                <div className='spinner'></div>
            </div>

            <div className='successMsg' style={{ opacity: messageBox.textBoxOpacity, visibility: messageBox.textBoxVisiblity}}>
                <h1> <i className='ri-checkbox-circle-fill'></i> Register Complete! </h1>
            </div>

            <div className='loginContainer'>
                <div className='loginForm'>
                    
                    <div className='title'>
                        <div className='logo'>
                            <img src={Logo} alt='Website Logo' />
                        </div>
                        
                        <div className='welcomeText'>
                            <p> Welcome to </p>
                            <h1> Interactive To-do List App! </h1>
                        </div>
                    </div>

                    <div className='login'>
                        <div className='loginText'>
                            <h1> {register.loginText} </h1>
                            <p> {register.loginDesc} </p>
                        </div>

                        <form onSubmit={!register.isRegister ? handleLogin : handleRegister}>
                            <div className='inputField' style={{ visibility: register.inputVisiblity, opacity: register.inputOpacity, display: register.inputDisplay }}>
                                <input type='text' placeholder='First Name' value={userInput.firstName} onChange={(e) => setUserInput({...userInput, firstName: e.target.value})} />
                                <input type='text' placeholder='Last Name' value={userInput.lastName} onChange={(e) => setUserInput({...userInput, lastName: e.target.value})}/>
                            </div>

                            <div className='inputField' style={{ visibility: register.inputVisiblity, opacity: register.inputOpacity, display: register.inputDisplay }}>      
                                <input type='email' placeholder='Email Address' value={userInput.emailAddress} onChange={(e) => setUserInput({...userInput, emailAddress: e.target.value})} />
                                <select value={userInput.gender} onChange={(e) => setUserInput({...userInput, gender: e.target.value})}>
                                    <option value=''> -- SELECT GENDER -- </option>
                                    <option value='Male'> Male </option>
                                    <option value='Female'> Female </option>
                                    <option value='Others'> Others </option>
                                </select>
                            </div>

                            <div className='inputField'>
                                <input type='text' placeholder='Username' value={userInput.username} onChange={(e) => setUserInput({...userInput, username: e.target.value})} />
                                <input type={passwordType} placeholder='Password' value={userInput.password} onChange={(e) => setUserInput({...userInput, password: e.target.value})} />
                            </div>

                            <div className='inputField'>
                                <div className='showPassword'>
                                    <label>
                                        <input type='checkbox' onClick={togglePasswordType} />
                                        Show Password
                                    </label>
                                </div>
                            </div>

                            <p className='error-msg'> {errorMsg} </p>

                            <div className='inputField'>
                                <button type='submit'> {register.loginText} </button>
                            </div>
                        </form>

                        <div className='registerLink'>
                            <p> {register.registerText} <span onClick={toggleInputs}> {register.spanText} </span> </p>
                        </div>
                    </div>

                </div>
            </div>
            </>):(
                <Main username={userInput.username} />
            )}
        </>
    )
}

export default Login