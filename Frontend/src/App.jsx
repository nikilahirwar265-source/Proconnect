import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { SignUp } from './Authentication/signupForm';
import { OtpForm } from './Authentication/otpForm';
import { UserSignupForm } from './Authentication/userSignup';
import { NabvarComponent } from './Navbar/NabvarComponent.jsx';
import { HomePage } from './Navbar/HomePage/homePage.jsx';
import { Networks } from './Navbar/Networks/Networks.jsx';
import { UserProfile } from './Navbar/UserProfile/userProfile';
import { UserConversations } from './Navbar/Message/userConversations.jsx';
import { UsersChats } from './Navbar/Message/usersChats.jsx';
import { Posts } from './Navbar/Post/post.jsx';
import { VisitUserProfile } from './Navbar/Networks/visitUserProfile.jsx';
import { LoginForm } from "./Authentication/loginForm";
import { ViewFollowersAndFollowing } from './Navbar/FollowersAndFollowing/followersAndFollowing.jsx';
import { SearchBar } from './Navbar/SearchBar/SearchBar.jsx';

import { app, listenForMessages } from "./firebase.jsx";
import { EditDialog } from "./Navbar/UserProfile/headlineEdit";





function App() {
  useEffect(() => {
    let unsubscribe;
    let cancelled = false;

    listenForMessages().then((cleanup) => {
      if (cancelled) {
        cleanup?.();
      } else {
        unsubscribe = cleanup;
      }
    });

    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, []);
  return (
    <>
      <app />
      <BrowserRouter>
        <NabvarComponent />

        <Routes>
          <Route path='/home' element={<HomePage />}></Route>
          <Route path="/networks" element={<Networks />} />
          <Route path="/create-post" element={<Posts />} />
          <Route path="/profile" element={<UserProfile />} />
          <Route path="/userConversations" element={< UserConversations />} />
          <Route path='/usersChats' element={<UsersChats />}></Route>
          <Route path='/visitUserProfile' element={<VisitUserProfile />}></Route>
          <Route path='/signup' element={<SignUp />}></Route>
          <Route path="/otpForm" element={<OtpForm />}></Route>
          <Route path="/userSignup" element={<UserSignupForm />}></Route>
          <Route path='/loginForm' element={<LoginForm />}></Route>
          <Route path='/viewFollowersAndFollowing' element={<ViewFollowersAndFollowing />}></Route>
          <Route path='/SearchBar' element={<SearchBar />}></Route>

        </Routes>
      </BrowserRouter >



    </>
  )
}

export default App
