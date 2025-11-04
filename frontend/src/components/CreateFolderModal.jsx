import {useContext} from 'react'
import { LuFolderPlus } from 'react-icons/lu';
import { AppContext } from '../contextApi';


const CreateFolderModal = () => {
  const { setCreateFolder, newFolder } = useContext(AppContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    const folderName = e.target.elements[0].value;
    newFolder(folderName);
    console.log('submitted folder name:', folderName);
    setCreateFolder(false);
  };

  return (
    <div className="absolute inset-0 bg-darkgray/50 w-full h-full z-50 flex items-center justify-center">
      <div className='bg-darkgray rounded-lg shadow-lg w-full max-w-[400px] text-white p-6'>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder='folder name'className='w-full bg-lightgray rounded-md p-4 mb-4' />
          <button type='submit' className='flex items-center gap-4 bg-orange text-white py-2 px-4 rounded-md hover:bg-lightorange cursor-pointer'>
            <LuFolderPlus className='inline-block ml-2' />
            Create Folder
          </button>
        </form>
      </div>
    </div>
  )
}

export default CreateFolderModal
