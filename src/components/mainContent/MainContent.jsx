import Chart from './Chart';
import Course from './Course';
import Header from './Header';
import WelcomeCard from './WelcomeCard';
import './MainContent.css';

const MainContent = () => {
  return (
    <div className='main-content'>
      <Header />
      <WelcomeCard />
      <Chart />
      <Course />
    </div>
  );
};
export default MainContent;
