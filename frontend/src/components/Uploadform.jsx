import  {useState, useContext} from 'react';
import axios from 'axios';
import {AppContext} from '../contextApi.jsx';
import { LuFilePlus2, LuX } from 'react-icons/lu';


const Uploadform = () => {
  const [file, setFile] = useState(null);
  const { setFileUploadModal} = useContext(AppContext);
  const [preview, setPreview] = useState(null);
  const [progress, setProgress] = useState(0)
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const onFileChange = (e) => {
    setError('');
    setSuccess('');
    const selectedFile = e.target.files[0];
    if(!selectedFile) return;
    setFile(selectedFile);

    if(selectedFile.type.startsWith('image/')) {
        const url = URL.createObjectURL(selectedFile);
        setPreview(url);
    } else {
      setPreview(null);
    }
  }

    const handleSubmit = async (e) => {
      e.preventDefault();
      if(!file) {
        setError('Please select a file to upload.');
        return
      }
    

    const formData = new FormData();
    formData.append('file', file);

    try {
      setLoading(true);
      const response = await axios.post('http://localhost:5000/upload', formData, {
        headers: {
          'content-type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          console.log(`Upload progress: ${percentCompleted}%`);
          setProgress(percentCompleted)
        }
      });

      setSuccess('File uploaded successfully!')
      setTimeout(() => {
        setFileUploadModal(false);
      }, 1000)

    } catch(err) {
      setError(err.response?.data?.message || 'File upload failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if(preview) {
      URL.revokeObjectURL(preview)
    }
    setFileUploadModal(false);
  }

  return (
    <div
     className="absolute inset-0 bg-darkgray/50 w-full h-full z-50 flex items-center justify-center"
     onClick={handleClose}
     >
     <div
      className='bg-darkgray rounded-lg shadow-lg max-w-[400px] w-full text-white p-6'
      onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className='text-lg font-semibold'>Upload File</h3>
          <button className='text-gray-400 hover:text-white' onClick={handleClose}> <LuX /> </button>
        </div>
        <form
         onSubmit={handleSubmit}
         className='border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center gap-4 hover:border-orange transition'>
            <input
             type="file" 
             onChange={onFileChange}
             className='w-full bg-lightgray rounded-md p-4' 
             placeholder='choose file'/>
             {preview && (
              <img
               src={preview}
               alt="preview"
               className='max-h-40 object-contain rounded'
               />
             )}
             <div className='flex justify-between w-full'>
            <button type='submit' className='bg-orange text-white py-2 px-4 rounded-md cursor-pointer hover:bg-orange/30'>
              <LuFilePlus2 className='inline-block mr-2' />
              {loading ? 'Uploading...' : 'Upload'}
            </button>
            <button
            type="button"
            onClick={handleClose}
            className='bg-lightgray text-darkgray py-3 px-4 rounded-md cursor-pointer hover:bg-lightgray/20'
            >
              <LuX className='inline-block mr-2'/>
              cancel
            </button>
             </div>
        </form>
        {progress > 0 && (
          <div className='w-full bg-gray-300 rounded-md h-2'>
            <div className='bg-orange h-2 rounded-md' style={{ width: `${progress}%` }} />
          </div>
        )}
        {error && <p className='text-red-500'>{error}</p>}
        {success && <p className='text-green-500'>{success}</p>}
        </div>
    </div>
  )
}

export default Uploadform
