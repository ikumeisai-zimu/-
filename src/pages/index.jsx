import Layout from "./Layout.jsx";

import Dashboard from "./Dashboard";

import Committees from "./Committees";

import Jobs from "./Jobs";

import ShiftManagement from "./ShiftManagement";

import MyPage from "./MyPage";

import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

const PAGES = {
    
    Dashboard: Dashboard,
    
    Committees: Committees,
    
    Jobs: Jobs,
    
    ShiftManagement: ShiftManagement,
    
    MyPage: MyPage,
    
}

function _getCurrentPage(url) {
    if (url.endsWith('/')) {
        url = url.slice(0, -1);
    }
    let urlLastPart = url.split('/').pop();
    if (urlLastPart.includes('?')) {
        urlLastPart = urlLastPart.split('?')[0];
    }

    const pageName = Object.keys(PAGES).find(page => page.toLowerCase() === urlLastPart.toLowerCase());
    return pageName || Object.keys(PAGES)[0];
}

// Create a wrapper component that uses useLocation inside the Router context
function PagesContent() {
    const location = useLocation();
    const currentPage = _getCurrentPage(location.pathname);
    
    return (
        <Layout currentPageName={currentPage}>
            <Routes>            
                
                    <Route path="/" element={<Dashboard />} />
                
                
                <Route path="/Dashboard" element={<Dashboard />} />
                
                <Route path="/Committees" element={<Committees />} />
                
                <Route path="/Jobs" element={<Jobs />} />
                
                <Route path="/ShiftManagement" element={<ShiftManagement />} />
                
                <Route path="/MyPage" element={<MyPage />} />
                
            </Routes>
        </Layout>
    );
}

export default function Pages() {
    return (
        <Router>
            <PagesContent />
        </Router>
    );
}