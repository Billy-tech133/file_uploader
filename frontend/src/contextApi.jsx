import {createContext, useState} from 'react';

 export const AppContext = createContext();

 export const AppProvider = ({children}) => {
    const [isUserRegistered, setIsUserRegistered] = useState(false);
    const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);
    const [registerModal, setRegisterModal] = useState(false);
    const [loginModal, setLoginModal] = useState(false);
    const [fileUploadModal, setFileUploadModal] = useState(false);
    const [moreActionsModal, setMoreActionsModal] = useState(false);
    const [createFolder, setCreateFolder] = useState(false);
    const [folders, setFolder] = useState(localStorage.getItem('folders') ? JSON.parse(localStorage.getItem('folders')) : {});

  const newFolder = (name) => {
        const folderObj = {
            id: Date.now(),
            name: name,
            createdAt: new Date(),
        };
        setFolder((prevFolder) => ({ ...prevFolder, [folderObj.id]: folderObj }));
        localStorage.setItem('folders', JSON.stringify({ ...folders, [folderObj.id]: folderObj }));
    };

    const value = {
             isUserRegistered, 
             setIsUserRegistered, 
             isUserLoggedIn, 
             setIsUserLoggedIn, 
             registerModal, 
             setRegisterModal, 
             loginModal, 
             setLoginModal,
             fileUploadModal,
             setFileUploadModal,
             moreActionsModal,
             setMoreActionsModal,
             createFolder,
             setCreateFolder,
             newFolder,
             folder: folders,
        }

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};

