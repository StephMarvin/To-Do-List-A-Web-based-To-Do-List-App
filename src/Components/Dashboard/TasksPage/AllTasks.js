import './Tasks.css'
import React, { useEffect, useState } from 'react';

function AllTasks(props) {

    const ACCOUNTS_TASK = JSON.parse(localStorage.getItem('user-tasks')) || [];

    const [tasks, setTasks] = useState([])
    const [originalTasks, setOriginalTasks] = useState([])
    const [search, setSearch] = useState('')

    const [loader, setLoader] = useState({
        loaderVisiblity: 'hidden',
        loaderOpacity: 0
    });

    const [messageBox, setMessageBox] = useState({
        textBoxOpacity: 0,
        textBoxVisiblity: 'hidden',
        bgColor: '',
        icon: '',
        msg: ''
    });

    useEffect(() => {
        const today = new Date().toISOString().split('T')[0];
        const getTasks = ACCOUNTS_TASK.filter((task) => {
            const taskDate = new Date(task.date).toISOString().split('T')[0];
            return task.username === props.username && taskDate >= today;
        });

        const sortedTask = getTasks.sort((a, b) => new Date(a.date) - new Date(b.date))
        setTasks(sortedTask);
        setOriginalTasks(sortedTask)
    }, [props.username])

    const handleSearch = (e) => {
        let input = e.target.value
        setSearch(input);

        if(input.trim() === '') {
            setTasks(originalTasks)
        }

        else {
            setTasks(tasks.filter((task) => task.task.toLowerCase().includes(input.toLowerCase())))
        }
        
    }

    const markAsDone = (taskId, username) => {
        setLoader({
            loaderVisiblity: 'visible',
            loaderOpacity: 1
        })

        const findIndex = ACCOUNTS_TASK.findIndex(task => task.taskId === taskId && task.username === username);

        if(findIndex !== -1) {
            ACCOUNTS_TASK.splice(findIndex, 1);

            localStorage.setItem('user-tasks', JSON.stringify(ACCOUNTS_TASK));
        }

        setTimeout(() => {
            setLoader({
                loaderVisiblity: 'visible',
                loaderOpacity: 1
            })

            setMessageBox({
                textBoxOpacity: 1,
                textBoxVisiblity: 'visible',
                bgColor: '#32CD32',
                icon: 'ri-check-line',
                msg: 'Task Complete!'
            })

            setTimeout(() => {
                window.location.reload();
            }, 2000)
        }, 3000)
    }

    const deleteTask = (taskId, username) => {
        setLoader({
            loaderVisiblity: 'visible',
            loaderOpacity: 1
        })

        const findIndex = ACCOUNTS_TASK.findIndex(task => task.taskId === taskId && task.username === username);

        if (findIndex !== -1) {
            ACCOUNTS_TASK.splice(findIndex, 1);

            localStorage.setItem('user-tasks', JSON.stringify(ACCOUNTS_TASK));
        }

        setTimeout(() => {
            setLoader({
                loaderVisiblity: 'visible',
                loaderOpacity: 1
            })

            setMessageBox({
                textBoxOpacity: 1,
                textBoxVisiblity: 'visible',
                bgColor: '#FF3131',
                icon: 'ri-delete-bin-line',
                msg: 'Task Deleted!'
            })

            setTimeout(() => {
                window.location.reload();
            }, 2000)
        }, 2000)
    }

    return(
    <>

        <div className='loader' style={{ visibility: loader.loaderVisiblity, opacity: loader.loaderOpacity }}>
            <div className='spinner'></div>
        </div>

        <div className='successMsg' style={{ opacity: messageBox.textBoxOpacity, visibility: messageBox.textBoxVisiblity }}>
            <h1 style={{ backgroundColor: messageBox.bgColor }}> <i className={messageBox.icon}></i> {messageBox.msg} </h1>
        </div>

        <div className='taskContainer'>

            <div className='taskTypeTitle'>
                <h1> All <span className='highlight'> Tasks </span> </h1>
                <span className='count'> {tasks.length} </span>
            </div>

            <div className='searchField'>
                <input type='text' placeholder='Search Task...' valu={search} onChange={handleSearch} />
            </div>

            <div className='tasksField'>
            {
                tasks.length > 0 ? (
                    tasks.map((item, index) => (<>
                        <div className='taskBox' key={index} title={item.task}>
                            <div className='taskName'>
                                <h3> {item.task.length > 20 ? `${item.task.slice(0, 20)}...` : `${item.task}`}  </h3>
                            </div>

                            <div className='taskDate'>
                                <p> Finish it on or before: </p>
                                <p> <b> {`${new Date(item.date).toDateString().slice(0, 3)}, ${new Date(item.date).toDateString().slice(3)}`} </b> </p>
                            </div>

                            <div className='btns'>
                                <button className='markAsDone' title={`Done ${item.taskId}`} onClick={() => markAsDone(item.taskId, item.username)}> <i className='ri-check-line'></i> </button>
                                <button className='deleteTask' title={`Delete ${item.taskId}`} onClick={() => deleteTask(item.taskId, item.username)}> <i className='ri-delete-bin-line'></i> </button>
                            </div>
                        </div>
                    </>))
                    
                ) : (
                    <div className='taskBox'>
                        <div className='taskName'>
                            <h3> No Tasks Yet. </h3>
                        </div>

                        <div className='taskDate'>  
                            <p> Add now! </p>
                        </div>

                        <div className='btns'>
                        </div>
                    </div>
                )
            }
            </div>

        </div>
    </>
    )
}

export default AllTasks