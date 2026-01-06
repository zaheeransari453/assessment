import { cardsData } from '../data';
import arrowRight from '../../assets/arrow-right.svg';
const Course = () => {
  return (
    <div className=''>
      <div className='cours-title d-flex justify-content-between align-items-center'>
        <h6>Your Saved Courses</h6>
        <span>
          More <img src={arrowRight} alt='' />
        </span>
      </div>

      <div className='skills-grid'>
        {cardsData.map((card) => (
          <div
            className='skill-card'
            key={card.id}
            style={{ background: card.color }}
          >
            <div className='skill-left'>
              <div className='icon-box'>
                <img src={card.icon} alt='' />
              </div>
              <div>
                <p className='level-text'>{card.level}</p>
                <h4 className='title-text'>{card.title}</h4>
              </div>
            </div>

            <img src={arrowRight} alt='' />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Course;
