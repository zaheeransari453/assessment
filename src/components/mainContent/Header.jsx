import searchIcon from '../../assets/search.svg';
import notificationIcon from '../../assets/notification.svg';
import useCurrentDate from '../hooks/useCurrentDate';

const Header = () => {
  const { dayName, shortMonth, day, year } = useCurrentDate();
  return (
    <div className='d-flex justify-content-between py-1'>
      <p className='heading mt-3'>My Dashboard</p>
      <div className='d-flex gap-3 align-items-center'>
        <small className='date'>
          {dayName}, {shortMonth} {day}, {year}
        </small>
        <div className='notification'>
          <img src={notificationIcon} alt='' />
        </div>
        <div className='search'>
          <img src={searchIcon} alt='' />
        </div>
      </div>
    </div>
  );
};

export default Header;
