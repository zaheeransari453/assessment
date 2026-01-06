import './RightPanel.css';
import profileAvatar from '../../assets/profile-avatar.jpg';
import profileSettingIcon from '../../assets/profile-setting.svg';

import { recommendedCourses } from '../data';
import { recentActivities } from '../data';

export default function RightPanel() {
  return (
    <div className='right-panel'>
      {/* Profile */}
      <div className='profile-card d-flex align-items-center justify-content-between'>
        <div className='d-flex align-items-center gap-3'>
          <img src={profileAvatar} alt='profile' className='profile-img' />
          <div className='profile-info'>
            <div>Jenny Jones</div>
            <small>Premium Member</small>
          </div>
        </div>
        <img src={profileSettingIcon} alt='' />
      </div>

      {/* Recommended */}
      <div className='section'>
        <h6 className='section-title'>Recommended</h6>

        {recommendedCourses.map(({ id, title, desc, icon }) => (
          <div className='item' key={id}>
            <div className='icon-box'>
              <img src={icon} alt={title} />
            </div>
            <div className='course-info'>
              <div>{title}</div>
              <p>{desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className='section'>
        <h6 className='section-title'>Recent Activity</h6>

        {recentActivities.map(({ id, title, date, icon }) => (
          <div className='activity' key={id}>
            <span className='icon-box'>
              <img src={icon} alt='Activity icon' />
            </span>
            <div className='activity-info'>
              <div>{title}</div>
              <small>{date}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
