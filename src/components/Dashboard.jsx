import Chat from './sideBar/Chat';
import MainContent from './mainContent/MainContent';
import Sidebar from './sideBar/Sidebar';
import RightPanel from './rightPanel/RightPanel';

export default function Dashboard() {
  return (
    <div className='dashboard min-vh-100 text-light p-2'>
      <div className='container-fluid gx-0'>
        <div className='content-wraper d-flex  flex-md-row flex-column'>
          <div className='d-md-flex flex-column gap-3'>
            <Sidebar></Sidebar>
            <Chat></Chat>
          </div>
          <MainContent></MainContent>
          <RightPanel />
        </div>
      </div>
    </div>
  );
}
