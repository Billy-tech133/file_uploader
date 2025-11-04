import {Router, Route, Routes} from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';  
import Footer from './components/Footer.jsx';
import { AppProvider } from './contextApi.jsx';
import FileUpload from './pages/FileUpload.jsx';


 const App = () => {
   return (
    <AppProvider>
      <div>
        <Navbar />
        <Routes>
           <Route path="/" element={<Home />} />
           <Route path="/upload" element={<FileUpload />} />
        </Routes>
      <Footer />
      </div>
      </AppProvider> 
   )
 }
 
 export default App
 