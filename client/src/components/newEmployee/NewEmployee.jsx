import React, { useState } from 'react';
import UploadImage from '../../routes/teamCreation/addEmployee/uploadImage/UploadImage';
import './newEmployee.css';
import Input from '../inputFields/Input'

const NewEmployee = () => {


    const [file, setFile] = useState(null);

    const handleFileChange = (event) => {
        const selectedFile = event.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
        }
    };

    const removeFile = () => {
        setFile(null);
    };


    return (
        <div className='newEmployee'>
            <form action="" className='newEmployeeForm'>
                <div className='contentNewEmployeeForm'>
                    <div className='contentContentEmployeeForm'>
                        <Input className={'singleInputNewEmployee'} label={'Name of Employee'} type={'text'} placeholder={'Name of Employee'} id={'inputNewEmployee'} />
                        <Input className={'singleInputNewEmployee'} label={'Email'} type={'email'} placeholder={'Email'} id={'inputNewEmployee'} />
                    </div>
                    <div className='contentContentEmployeeForm'>
                        <Input className={'singleInputNewEmployee'} label={'Role fo Employee'} type={'text'} placeholder={'Role of Employee'} id={'inputNewEmployee'} />
                        <Input className={'singleInputNewEmployee'} label={'Password'} type={'password'} placeholder={'password'} id={'inputNewEmployee'} />
                    </div>
                    <div className='contentImageUploadEmployee'>
                        <UploadImage file={file} handleFileChange={handleFileChange} removeFile={removeFile} />
                    </div>
                </div>
                <button type='submit'>create new employee</button>
            </form>
        </div>
    )
}

export default NewEmployee