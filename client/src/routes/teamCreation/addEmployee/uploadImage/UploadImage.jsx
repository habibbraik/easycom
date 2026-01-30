import React from 'react';
import { IoMdClose } from "react-icons/io";
import './uploadImage.css';

const UploadImage = ({ file, handleFileChange, removeFile }) => {

    return (
        <div className="upload-add-employee-container">
        <label htmlFor="file-add-employee-upload" className={file ? 'upload-add-employee-box fill' : 'upload-add-employee-box'}>
            {file ? (
                <>
                    <img src={URL.createObjectURL(file)} alt="Uploaded" className="preview-add-employee-image" />
                    <span className="remove-add-employee-btn" onClick={removeFile}><IoMdClose /></span>
                </>
            ) : (
                <div className="upload-add-employee-placeholder">
                    <span className="upload-add-employee-icon">📷</span>
                    <p>Upload Image</p>
                </div>
            )}
            <input id="file-add-employee-upload" type="file" onChange={handleFileChange} accept="image/*" />
        </label>
    </div>
    )
}

export default UploadImage