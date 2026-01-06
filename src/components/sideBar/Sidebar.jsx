import dashboardIcon from '../../assets/dashboard.svg';
import chatIcon from '../../assets/chat.svg';
import learningIcon from '../../assets/learning.svg';
import lessonIcon from '../../assets/lesson.svg';
import personalIcon from '../../assets/personal.svg';
import settingIcon from '../../assets/setting.svg';
import './Sidebar.css';
import { useEffect, useState } from 'react';
import { MdMenu } from 'react-icons/md';
const Sidebar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);
  return (
    <>
      <div className='sidebar d-md-flex w-md-auto w-100 flex-column'>
        <div className='fw-bold text-center d-md-block d-flex justify-content-between mb-4'>
          <img
            src='./logo.png'
            alt=''
            className='d-md-inline-block d-none'
            width={'95px'}
            height={'104px'}
          />
          <img
            src='./logo.png'
            alt=''
            className='d-md-none d-inline-block'
            width={'60px'}
            height={'69px'}
          />
          <div className='header d-md-none d-flex align-items-center'>
            <button
              className='menu-btn d-md-block d-lg-none'
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <MdMenu className='fs-2 bg-transparent' />
            </button>
          </div>
        </div>

        <div className='my-navbar d-md-flex d-none flex-column'>
          {[
            {
              name: 'Dashboard',
              icon: dashboardIcon,
            },
            { name: 'My Lessons', icon: lessonIcon },
            { name: 'My Personal AI', icon: personalIcon },
            { name: 'My Learning Prep', icon: learningIcon },
            { name: 'Chat', icon: chatIcon },
            { name: 'Settings', icon: settingIcon },
          ].map((item) => (
            <div key={item.name} className='nav-link d-flex'>
              <img
                src={item.icon}
                alt={item.name + 'icon'}
                width='16px'
                height='16px'
              />
              <p className='item-name m-0'>{item.name}</p>
            </div>
          ))}
        </div>

        {menuOpen && (
          <div className='my-navbar d-flex d-md-none flex-column'>
            {[
              {
                name: 'Dashboard',
                icon: dashboardIcon,
              },
              { name: 'My Lessons', icon: lessonIcon },
              { name: 'My Personal AI', icon: personalIcon },
              { name: 'My Learning Prep', icon: learningIcon },
              { name: 'Chat', icon: chatIcon },
              { name: 'Settings', icon: settingIcon },
            ].map((item) => (
              <div key={item.name} className='nav-link d-flex'>
                <img
                  src={item.icon}
                  alt={item.name + 'icon'}
                  width='16px'
                  height='16px'
                />
                <p className='item-name m-0'>{item.name}</p>
              </div>
            ))}
          </div>
        )}
        <div className='theme-btn d-md-flex d-none align-items-center dark-switch'>
          <input
            type='checkbox'
            id='darkToggle'
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          />
          <label htmlFor='darkToggle'>
            <span className='thumb'></span>
          </label>
          <span className='label-text'>
            {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </span>
        </div>

        {menuOpen && (
          <div className='theme-btn d-md-none d-flex align-items-center dark-switch'>
            <input
              type='checkbox'
              id='darkToggle'
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            />
            <label htmlFor='darkToggle'>
              <span className='thumb'></span>
            </label>
            <span className='label-text'>
              {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
            </span>
          </div>
        )}
      </div>
    </>
  );
};

export default Sidebar;
