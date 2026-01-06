import avatarImage from '../../assets/avatar.png';
import microphoneIcon from '../../assets/microphone.svg';
import paperPlaneIcon from '../../assets/paper-plane.svg';
const WelcomeCard = () => {
  return (
    <div className='welcome-card d-flex align-items-center'>
      <div className='avatar'>
        <img src={avatarImage} alt='' />
      </div>
      <div className='avatar-content flex-grow-1'>
        <h5>Welcome back, Tyler!</h5>
        <p>You’ve learned 80% of your goal this week.</p>
        <div className='input-container d-flex align-items-center'>
          <img src={microphoneIcon} className='me-5' alt='microphone icon' />

          <input type='text' placeholder='What can I help you with today?' />
          <img
            src={paperPlaneIcon}
            className='d-flex ms-auto'
            alt='paper plane icon'
          />
        </div>
      </div>
    </div>
  );
};

export default WelcomeCard;
