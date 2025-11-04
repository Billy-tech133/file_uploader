import { useState, useContext } from 'react'
import Sidebar from '../components/Sidebar'
import { LuFolderPlus, LuUpload } from 'react-icons/lu';
import { HiOutlineDotsHorizontal } from 'react-icons/hi';
import myFolder from '../assets/folder.svg'
import filepdf from '../assets/filepdf.svg'
import fileimg from '../assets/filedoc.svg'
import MoreActions from '../components/MoreActions.jsx';
import Uploadform from '../components/Uploadform.jsx';
import { AppContext } from '../contextApi.jsx';
import CreateFolderModal from '../components/CreateFolderModal.jsx';


const FileUpload = () => {
    // local state to track which item's MoreActions is open
    const [activeMoreActionsId, setActiveMoreActionsId] = useState(null);
    const {fileUploadModal, setFileUploadModal, createFolder, setCreateFolder, folder} = useContext(AppContext);


    

  return (
    <main className='relative min-h-screen mx-auto p-4 flex gap-6'>
      <section className='bg-lightgray-3/40 w-[90%] md:ml-[400px] rounded-lg shadow-lg w-full text-white border-2 border-dashed border-darkgray p-6'>
        <nav className='flex items-center space-x-4 mb-6 border-b-2 border-darkgray pb-4 justify-start'>
        <h2 className='text-xl font-bold text-darkgray'>Home</h2>
        <button onClick={() => setCreateFolder(!createFolder)} type='button' className='flex items-center gap-2 text-darkgray border-b-2 border-darkgray py-2 px-4 hover:text-orange hover:border-orange'>
            <LuFolderPlus />
            Create Folder
        </button>
        <button onClick={() => setFileUploadModal(!fileUploadModal)} type='button' className='flex items-center gap-2 text-darkgray border-b-2 border-darkgray py-2 px-4 hover:text-orange hover:border-orange'>
            <LuUpload />
            Upload Files
        </button>
        </nav>
        <div className='container grid grid-cols-4 gap-6 mb-6'>
          {folder && Object.values(folder).map((item) => (
            <div
              key={item.id}
              className='relative flex flex-col items-center justify-center p-4 rounded-lg hover:bg-lightgray-3/40 cursor-pointer group'
              onMouseLeave={() => setActiveMoreActionsId(null)}
            >
                <button
                  type='button'
                  onClick={(e) => { e.stopPropagation(); setActiveMoreActionsId(prev => prev === item.id ? null : item.id); }}
                  className='opacity-0 self-end mb-2 group-hover:opacity-100 cursor-pointer'
                >
                    <HiOutlineDotsHorizontal className='text-2xl text-darkgray' />
                </button>
                {activeMoreActionsId === item.id && <MoreActions />}
                <img src={myFolder} alt="Folder" />
                <p className='mt-2 text-sm text-darkgray'>{item.name}</p>
            </div>
          ))}
            <div
              className='relative flex flex-col items-center justify-center p-4 rounded-lg hover:bg-lightgray-3/40 cursor-pointer group'
              onMouseLeave={() => setActiveMoreActionsId(null)}
            >
                <button
                  type='button'
                  onClick={(e) => { e.stopPropagation(); setActiveMoreActionsId(prev => prev === 'item-3' ? null : 'item-3'); }}
                  className='opacity-0 self-end mb-2 group-hover:opacity-100 cursor-pointer'
                >
                    <HiOutlineDotsHorizontal className='text-2xl text-darkgray' />
                </button>
                {activeMoreActionsId === 'item-3' && <MoreActions />}
                <img src={filepdf} alt="PDF" />
                <p className='mt-2 text-sm text-darkgray'>PDF</p>
            </div>

            <div
              className='relative flex flex-col items-center justify-center p-4 rounded-lg hover:bg-lightgray-3/40 cursor-pointer group'
              onMouseLeave={() => setActiveMoreActionsId(null)}
            >
                <button
                  type='button'
                  onClick={(e) => { e.stopPropagation(); setActiveMoreActionsId(prev => prev === 'item-4' ? null : 'item-4'); }}
                  className='opacity-0 self-end mb-2 group-hover:opacity-100 cursor-pointer'
                >
                    <HiOutlineDotsHorizontal className='text-2xl text-darkgray' />
                </button>
                {activeMoreActionsId === 'item-4' && <MoreActions />}
                <img src={fileimg} alt="Image" />
                <p className='mt-2 text-sm text-darkgray'>Image</p>
            </div>
        </div>
      </section>
      {createFolder && <CreateFolderModal />}
      {fileUploadModal &&  <Uploadform />}
      <Sidebar />
    </main>
  )
}

export default FileUpload
