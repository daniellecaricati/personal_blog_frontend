import React from 'react';
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import {Home} from './services/pages/home/Home';
import { Navbar} from './components/navbar/Navbar';
import { Footer } from './components/footer/Footer';
import { CreateProfile } from './services/pages/profile/CreateProfile';
import { Login } from './services/pages/login/Login';
import { AuthProvider } from './contexts/AuthProvider';
import { ThemeList } from './components/theme/themelist/ThemeList';
import { FormTheme } from './components/theme/formTheme/FormTheme';
import { DeleteTheme } from './components/theme/deleteTheme/DeleteTheme';
import { PostList } from './components/post/postlist/PostList';
import { FormPost } from './components/post/formpost/FormPost';
import { DeletePost } from './components/post/deletepost/DeletePost';
import { Profile } from './services/pages/profile/Profile';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';



const App: React.FC = () => {
  return (
    <> 
    <ToastContainer /> 
    <AuthProvider> 
      <BrowserRouter>
        <div className="flex flex-col min-h-screen bg-zinc-50">
          <Navbar />          
            <div className="flex-grow">
              <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/home" element={<Home />} />
                <Route path="/create-profile" element={<CreateProfile />} />
                <Route path="/login" element={<Login />} />  
                <Route path="/themes" element={<ThemeList />} />     
                <Route path="/create-theme" element={<FormTheme />} />
                <Route path="/edit-theme/:id" element={<FormTheme />} />   
                <Route path="/delete-theme/:id" element={<DeleteTheme />} />   
                <Route path="/posts" element={<PostList />} />
                <Route path="/create-post" element={<FormPost />} />
                <Route path="/edit-post/:id" element={<FormPost />} />
                <Route path="/delete-post/:id" element={<DeletePost />} />
                <Route path="/profile" element={<Profile />} />
              </Routes>
            </div>
          <Footer />
        </div>    
      </BrowserRouter>
    </AuthProvider>
    </>
  );
}

export default App;