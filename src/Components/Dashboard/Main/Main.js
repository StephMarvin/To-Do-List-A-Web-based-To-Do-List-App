import './Main.css'
import './AddTask.css'
import Logo from '../../../Assets/web-logo.png'
import Login from '../../Login-Page/Login.js'
import AllTasks from '../TasksPage/AllTasks.js'
import Today from '../TasksPage/Today.js'
import Upcoming from '../TasksPage/Upcoming.js'
import Missed from '../TasksPage/Missed.js'
import Profile from '../Profile/Profile.js'
import React, { useState, useEffect } from 'react'

function Main(props) {

    const ACCOUNTS_DATA = JSON.parse(localStorage.getItem('user-accounts-data')) || [];
    const ACCOUNTS_TASK = JSON.parse(localStorage.getItem('user-tasks')) || [];

    const today = new Date().toISOString().split('T')[0];

    const [addTask, setTask] = useState({
        task: '',
        date: ''
    });

    const [loader, setLoader] = useState({
        loaderVisiblity: 'hidden',
        loaderOpacity: 0
    });

    const [messageBox, setMessageBox] = useState({
        textBoxOpacity: 0,
        textBoxVisiblity: 'hidden'
    });

    const [userData, setUserData] = useState({});
    const [tasksToday, setTasksToday] = useState([]);
    const [upTasks, setUpTasks] = useState([]);
    const [missedTasks, setMissedTasks] = useState([])

    const [toggleMenu, setToggleMenu] = useState(window.innerWidth < 679 ? '68px' : '300px')
    const [loggedIn, setLoggedIn] = useState(true);

    const [modalTask, setModalTask] = useState(false);
    const [showAll, setShowAll] = useState(localStorage.getItem('show-all') === 'true' ? true : false);
    const [showToday, setShowToday] = useState(localStorage.getItem('show-today') === 'true' ? true : false);
    const [showUpcoming, setShowUpcoming] = useState(localStorage.getItem('show-upcoming') === 'true' ? true : false);
    const [showMissed, setShowMissed] = useState(localStorage.getItem('show-missed') === 'true' ? true : false);
    const [showProfile, setShowProfile] = useState(localStorage.getItem('show-profile') === 'true' ? true : false);

    useEffect(() => {

        const getData = ACCOUNTS_DATA.find((user) => {
            return user.username === props.username;
        });

        if(getData) {
            const getTaskToday = ACCOUNTS_TASK.filter((task) => {
                return task.username === props.username && task.date === today;
            });
    
            const getUpcomingTask = ACCOUNTS_TASK.filter((task) => {
                const taskDate = new Date(task.date).toISOString().split('T')[0];
                return task.username === props.username && taskDate > today;
            });

            const getMissedTasks = ACCOUNTS_TASK.filter((task) => {
                const taskDate = new Date(task.date).toISOString().split('T')[0];
                return task.username === props.username && taskDate < today;
            });
    
            setUserData(getData);
            setTasksToday(getTaskToday);
            setUpTasks(getUpcomingTask);
            setMissedTasks(getMissedTasks);
        }
    }, [props.username]);


    const showModal = () => {
        setModalTask(true);
    }

    const showAllTasks = () => {
        setShowAll(true)
        setShowToday(false);
        setShowUpcoming(false);
        setShowMissed(false);
        setShowProfile(false);

        localStorage.setItem('show-all', 'true');
        localStorage.setItem('show-today', 'false');
        localStorage.setItem('show-upcoming', 'false');
        localStorage.setItem('show-missed', 'false');
        localStorage.setItem('show-profile', 'false')
    }

    const showTasksToday = () => {
        setShowAll(false)
        setShowToday(true);
        setShowUpcoming(false);
        setShowMissed(false);
        setShowProfile(false)

        localStorage.setItem('show-all', 'false');
        localStorage.setItem('show-today', 'true');
        localStorage.setItem('show-upcoming', 'false');
        localStorage.setItem('show-missed', 'false');
        localStorage.setItem('show-profile', 'false')
    }

    const showUpcomingTasks = () => {
        setShowAll(false)
        setShowToday(false);
        setShowUpcoming(true);
        setShowMissed(false);
        setShowProfile(false)


        localStorage.setItem('show-all', 'false');
        localStorage.setItem('show-today', 'false');
        localStorage.setItem('show-upcoming', 'true');
        localStorage.setItem('show-missed', 'false');
        localStorage.setItem('show-profile', 'false')
    }

    const showMissedTasks = () => {
        setShowAll(false)
        setShowToday(false);
        setShowUpcoming(false);
        setShowMissed(true);
        setShowProfile(false)

        localStorage.setItem('show-all', 'false');
        localStorage.setItem('show-today', 'false');
        localStorage.setItem('show-upcoming', 'false');
        localStorage.setItem('show-missed', 'true');
        localStorage.setItem('show-profile', 'false')
    }

    const showMyProfile = () => {
        setShowAll(false)
        setShowToday(false);
        setShowUpcoming(false);
        setShowMissed(false);
        setShowProfile(true)

        localStorage.setItem('show-all', 'false');
        localStorage.setItem('show-today', 'false');
        localStorage.setItem('show-upcoming', 'false');
        localStorage.setItem('show-missed', 'false');
        localStorage.setItem('show-profile', 'true')
    }

    function toggleTask() {
        setToggleMenu(toggleMenu === '300px' ? '68px' : '300px')
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if(addTask.task.trim() !== '' && addTask.date.trim() !== '') {
            const randomNumber = Math.floor(Math.random() * (999999 - 111111 + 1)) + 111111;
            const newTask = {
                taskId: `task#${randomNumber}`,
                username: props.username,
                task: addTask.task,
                date: addTask.date
            }

            const UPDATE_TASKS = [...ACCOUNTS_TASK, newTask]
            localStorage.setItem('user-tasks', JSON.stringify(UPDATE_TASKS))

            setLoader({
                loaderVisiblity: 'visible',
                loaderOpacity: 1
            })

            setTimeout(() => {  

                setModalTask(false);
                setTask({
                    task: '',
                    date: ''
                })

                setLoader({
                    loaderVisiblity: 'visible',
                    loaderOpacity: 1
                }) 

                setMessageBox({
                    textBoxOpacity: 1,
                    textBoxVisiblity: 'visible'
                })

                setTimeout(() => { 
                    window.location.reload();

                }, 2000)
            }, 2000)
        }
    }

    const logout = () => {
        setLoader({
            loaderVisiblity: 'visible',
            loaderOpacity: 1
        })

        setTimeout(() => {
            setLoader({
                loaderVisiblity: 'hidden',
                loaderOpacity: 0
            })

            setLoggedIn(false);
            localStorage.setItem('show-all', 'true');
            localStorage.setItem('show-today', 'false');
            localStorage.setItem('show-upcoming', 'false');
            localStorage.setItem('show-missed', 'false');
            localStorage.setItem('show-profile', 'false');

            localStorage.removeItem('login-status');
            localStorage.removeItem('user-logged')
        }, 3000)
    }

    return(
        <>
            {loggedIn ? (<>

                <div className='successMsg' style={{ opacity: messageBox.textBoxOpacity, visibility: messageBox.textBoxVisiblity}}>
                    <h1> <i className='ri-checkbox-circle-fill'></i> Task Added! </h1>
                </div>

                { modalTask && (
                    <div className='modal'>

                        <div className='modalField'>
                            <div className='modalTitle'>
                                <h1> Add Task </h1>
        
                                <span onClick={() => setModalTask(false)}> < i className='ri-close-large-line'></i> </span>
                            </div>
        
                            <div className='modalForm'>
                                <form onSubmit={handleSubmit}>
                                    <div className='modalInput'>
                                        <label> Task Name: </label>
                                        <input type='text' placeholder='Task Name' autoFocus value={addTask.task} onChange={(e) => setTask({...addTask, task: e.target.value})} />
                                    </div>
        
                                    <div className='modalInput'>
                                        <label> Completion Date: </label>
                                        <input type='date' min={today} value={addTask.date} onChange={(e) => setTask({...addTask, date: e.target.value})}/>
                                    </div>
        
                                    <div className='modalInput'>
                                        <button type='submit'> Add Task </button>
                                    </div>
                                </form>
                            </div>
        
                            
                        </div>
    
                    </div>
                )}

                <div className='loader' style={{ visibility: loader.loaderVisiblity, opacity: loader.loaderOpacity }}>
                <div className='spinner'></div>
                </div>

                <div className='mainContainer'>
                    <header className='header'>
                        <div className='logo'>
                            <img src={Logo} alt='Website Logo' />
                            <h1> Interactive <span>To-do List</span> App. </h1>
                        </div>
                    </header>

                    <div className='dashboard'>
                        <div className='navigationBar' style={{ width: toggleMenu }}>

                            {toggleMenu === '300px' && <h1 className='userGreeting'> Hello, <span className='user'> {userData.firstName}!</span> </h1>}             

                            <div className='taskBar'>

                                <div className='taskTitle'>
                                    <i className='ri-menu-line' title='Toggle Task' onClick={toggleTask}></i>
                                    { toggleMenu === '300px' && <h2> My Tasks </h2>}
                                </div>
                                
                                {toggleMenu === '300px' && <hr />}  

                                <br />  

                                <button title='Add Task' style={{ width: toggleMenu === '300px' ? '100%' : '45px'}} onClick={showModal}>
                                    <div className='btnText' >  
                                        <i className='ri-add-line'></i>
                                        Add Task
                                    </div>     
                                </button>

                                <button title='All Tasks' style={{ width: toggleMenu === '300px' ? '100%' : '45px'}} onClick={showAllTasks}>
                                    <div className='btnText'>
                                        <i className='ri-list-ordered'></i>
                                        All Tasks
                                    </div>

                                    <p className='all'>
                                        {Number(tasksToday.length) + Number(upTasks.length)}
                                    </p>                     
                                </button>

                                <button title='Tasks Today' style={{ width: toggleMenu === '300px' ? '100%' : '45px'}} onClick={showTasksToday}>
                                    <div className='btnText'>
                                        <i className='ri-timer-line'></i>
                                        Today
                                    </div>
                                    
                                    <p className='today'>
                                        {tasksToday.length}
                                    </p>
                                </button>

                                <button title='Upcoming Tasks' style={{ width: toggleMenu === '300px' ? '100%' : '45px'}} onClick={showUpcomingTasks}>
                                    <div className='btnText'>
                                        <i className='ri-calendar-schedule-line'></i>
                                        Upcoming
                                    </div>

                                    <p className='upcoming'>
                                        {upTasks.length}
                                    </p>                     
                                </button>        

                                <button title='Missed Tasks' style={{ width: toggleMenu === '300px' ? '100%' : '45px'}} onClick={showMissedTasks}>
                                    <div className='btnText'>
                                        <i className='ri-close-line'></i>
                                        Missed
                                    </div>

                                    <p className='missed'>
                                        {missedTasks.length}
                                    </p>                     
                                </button>        

                                <br />

                                <button title='My Profile' style={{ width: toggleMenu === '300px' ? '100%' : '45px'}} onClick={showMyProfile}>
                                    <div className='btnText' >  
                                        <i className='ri-user-3-line'></i>
                                        {userData.firstName} {userData.lastName}
                                    </div>     
                                </button>

                                <button title='Logout' onClick={logout} style={{ width: toggleMenu === '300px' ? '100%' : '45px'}}>
                                    <div className='btnText' >  
                                        <i className='ri-logout-box-line'></i>
                                        Logout
                                    </div>     
                                </button>

                            </div>
                        </div>

                        <div className='dashboardContent'>
                            {showAll && <AllTasks username={userData.username} />}
                            {showToday && <Today username={userData.username} />}
                            {showUpcoming && <Upcoming username={userData.username} />}
                            {showMissed && <Missed username={userData.username} />}
                            {showProfile && <Profile username={userData.username} />}
                        </div>
                    </div>   

                </div>
            </>) : (
                <Login />
            )}
        </>
    )
}

export default Main