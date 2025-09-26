import './Profile.css'
import Male from '../../../Assets/male.png';
import Female from '../../../Assets/female.png';
import Others from '../../../Assets/others.png';
import React, { useState, useEffect } from 'react'

function Profile(props) {

    const ACCOUNTS_DATA = JSON.parse(localStorage.getItem('user-accounts-data')) || [];
    const ACCOUNTS = JSON.parse(localStorage.getItem('user-accounts')) || [];

    const [data, setData] = useState({});
    const [account, setAccount] = useState({})
    const [icon, setIcon] = useState();

    const [passwordType, setPasswordType] = useState('password')

    useEffect(() => {
        const getData = ACCOUNTS_DATA.find((user) => {
            return user.username === props.username;
        });

        if(getData) {
            setData(getData);

            if(getData.gender === 'Male') {
                setIcon(Male)
            }
            else if(getData.gender === 'Female') {
                setIcon(Female)
            }
            else {
                setIcon(Others)
            }

            const getAccount = ACCOUNTS.find((user) => {
                return user.username === props.username
            })

            setAccount(getAccount)
        }
    }, [props.username])

    const [loader, setLoader] = useState({
        loaderVisiblity: 'hidden',
        loaderOpacity: 0
    });

    const [messageBox, setMessageBox] = useState({
        textBoxOpacity: 0,
        textBoxVisiblity: 'hidden'
    });

    const togglePasswordType = () => {
        setPasswordType(passwordType === 'password' ? 'text' : 'password')
    }

    const saveProfile = (e) => {
        e.preventDefault();

        setLoader({
            loaderVisiblity: 'visible',
            loaderOpacity: 1
        })

        const getAccountData = ACCOUNTS_DATA.find((user) => user.username === props.username);

        if(getAccountData) {
            getAccountData.firstName = data.firstName;
            getAccountData.lastName = data.lastName;
            getAccountData.emailAddress = data.emailAddress;

            const getPass = ACCOUNTS.find((user) => user.username === props.username);

            if(getPass) {
                getPass.password = account.password;
            }

            localStorage.setItem('user-accounts-data', JSON.stringify(ACCOUNTS_DATA));
            localStorage.setItem('user-accounts', JSON.stringify(ACCOUNTS));
        }

        setTimeout(() => {
            setMessageBox({
                textBoxOpacity: 1,
                textBoxVisiblity: 'visible'
            })

            setTimeout(() => {
                window.location.reload();
            },2000)
        }, 3000)
    }

    return(
        <>
            <div className='loader' style={{ visibility: loader.loaderVisiblity, opacity: loader.loaderOpacity }}>
                <div className='spinner'></div>
            </div>

            <div className='successMsg' style={{ opacity: messageBox.textBoxOpacity, visibility: messageBox.textBoxVisiblity}}>
                <h1> <i className='ri-checkbox-circle-fill'></i> Profile Saved! </h1>
            </div>

            <div className='profileContainer'>
                <div className='profileTitle'>
                    <h1> My <span className='highlight'> Profile </span> </h1>
                    <span className='verified' title='Verified Account'> <i className='ri-shield-check-line'></i> </span>
                </div>
            </div>

            <div className='profileField'>
                
                <div className='profileName'>
                    <div className='userImg'>
                        <img src={icon} alt='userImg'/>
                    </div>
                    <div className='userNames'>
                        <h1> {`${data.firstName} ${data.lastName}`} </h1>
                        <p> {data.username} </p>
                    </div>
                </div>

                <div className='profileEdit'>
                    <form onSubmit={saveProfile}>
                        <div className='inputField' >
                            <input type='text' placeholder='First Name' value={data.firstName} onChange={(e) => setData({...data, firstName: e.target.value})} />
                            <input type='text' placeholder='Last Name' value={data.lastName} onChange={(e) => setData({...data, lastName: e.target.value})}/>
                        </div>

                        <div className='inputField' >      
                            <input type='email' placeholder='Email Address' value={data.emailAddress} onChange={(e) => setData({...data, emailAddress: e.target.value})}/>
                            <input type={passwordType} placeholder='Password' value={account.password} onChange={(e) => setAccount({...account, password: e.target.value})} />
                        </div>

                        <div className='inputField'>
                            <div className='showPassword'>
                                <label>
                                    <input type='checkbox' onClick={togglePasswordType} />
                                    Show Password
                                </label>
                            </div>
                        </div>

                        <div className='inputField'>
                            <button type='submit'> Save </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Profile