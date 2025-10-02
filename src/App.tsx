import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home/Home";
// import About from './components/About/About';
// import Alerts from './components/Alerts/Alerts';
// import AllApplications from './components/AllApplications/AllApplications';
// import Application from './components/Application/Application';
// import Auth from './components/Auth/Auth';
// import NotFound from './components/Errors/NotFound';
// import ServerError from './components/Errors/ServerError';
// import EventManager from './components/EventManager/EventManager';
// import Profiles from './components/Profiles/Profiles';
// import Settings from './components/Settings/Settings';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/about" component={About} />
                    <Route path="/alerts" component={Alerts} />
                    <Route path="/all-applications" component={AllApplications} />
                    <Route path="/application" component={Application} />
                    <Route path="/auth" component={Auth} />
                    <Route path="/profiles" component={Profiles} />
                    <Route path="/settings" component={Settings} />
                    <Route path="/event-manager" component={EventManager} />
                    <Route path="/404" component={NotFound} />
                    <Route path="/500" component={ServerError} />
                    <Route component={NotFound} /> */}
      </Routes>
    </Router>
  );
};

export default App;
