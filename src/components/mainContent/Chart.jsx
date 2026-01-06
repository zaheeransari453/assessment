import dropdownIcon from '../../assets/dropdown.svg';
import { weeklyData } from '../data';
import { colorMap } from '../data';
const Chart = () => {
  return (
    <div className='chart-section'>
      <div className='chartNav d-flex gap-3'>
        <span>Time Spent Learning</span>
        <span>Latest Results</span>
      </div>
      <div className='chart-card'>
        <div className='d-flex justify-content-end mb-3'>
          <span className='badge bg-purple'>Last Week</span>
          <img src={dropdownIcon} alt='dropdown icon' />
        </div>

        <div className='weekly-chart'>
          {weeklyData.map((item) => (
            <div key={item.day} className='chart-column'>
              <span className='day-label'>{item.day}</span>

              <div className='pill'>
                {
                  item.segments.reduce(
                    (acc, seg, index) => {
                      const bottom = acc.total;
                      acc.total += seg.value;

                      const isFirst = index === 0;
                      const isLast = index === item.segments.length - 1;

                      acc.elements.push(
                        <div
                          key={index}
                          className='pill-segment'
                          style={{
                            height: `${seg.value}%`,
                            bottom: `${bottom}%`,
                            background: colorMap[seg.type],
                            borderRadius: isFirst
                              ? '0 0 20px 20px'
                              : isLast
                              ? '20px 20px 0 0'
                              : '0',
                          }}
                        />
                      );

                      return acc;
                    },
                    { total: 0, elements: [] }
                  ).elements
                }
              </div>
            </div>
          ))}
        </div>

        <div className='chart-legend'>
          <span>
            <i style={{ background: '#B6F09C' }} /> Vocabulary
          </span>
          <span>
            <i style={{ background: '#9157FB' }} /> Grammar
          </span>
          <span>
            <i style={{ background: '#FF5A00' }} /> Listening
          </span>
          <span>
            <i style={{ background: '#BDBDBD' }} /> Writing
          </span>
        </div>
      </div>
    </div>
  );
};

export default Chart;
