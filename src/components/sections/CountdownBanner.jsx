import { COUNTDOWN } from '../../data/site.js';
import useCountdown from '../../hooks/useCountdown.js';
import './countdown.css';

const pad = (n) => String(n).padStart(2, '0');

export default function CountdownBanner() {
  const { complete, remaining } = useCountdown(COUNTDOWN.endDate);
  const bg = COUNTDOWN.background.sizes;
  const style = {
    '--bg-sm': `url(${bg[0][1]})`,
    '--bg-md': `url(${bg[1][1]})`,
    '--bg-lg': `url(${bg[2][1]})`,
    '--bg-xl': `url(${bg[3][1]})`,
  };

  return (
    <section className="countdown-wrap sec sec--white" aria-live="polite">
      <div className="container">
        <div className="countdown reveal" style={style}>
          <div className="countdown__bg" aria-hidden="true" />
          <div className="countdown__content">
            <span className="countdown__eyebrow">Monthly Lucky Draw</span>
            {complete ? (
              <>
                <h2 className="countdown__heading">{COUNTDOWN.complete.headline}</h2>
                <p className="countdown__text">{COUNTDOWN.complete.description}</p>
              </>
            ) : (
              <>
                <h2 className="countdown__heading">{COUNTDOWN.running.headline}</h2>
                <p className="countdown__text">{COUNTDOWN.running.description}</p>
                <div className="countdown__tiles">
                  {Object.entries(COUNTDOWN.labels).map(([key, l]) => (
                    <div className="countdown__tile" key={key}>
                      <span className="countdown__num">{pad(remaining[key])}</span>
                      <span className="countdown__unit countdown__unit--desk">{l.label}</span>
                      <span className="countdown__unit countdown__unit--mob">{l.mobileLabel}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
