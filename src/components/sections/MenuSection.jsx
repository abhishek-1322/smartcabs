import './menu.css';

/** Menu / price list (used for "Our Fleets" and "To Delhi Airport"). */
export default function MenuSection({ data, theme = 'light', id }) {
  return (
    <section className={`section menu menu--${theme} ${theme === 'primary' ? 'section--primary' : 'section--white'}`} id={id}>
      <div className="container">
        <h2 className="t-section-label menu__label">{data.sectionTitle}</h2>
        <div className="menu__category">
          <div className="menu__head">
            <h3 className="t-heading-lg menu__cat-title">{data.categoryTitle}</h3>
            <p className="menu__cat-desc">{data.categoryDescription}</p>
          </div>
          <div className="menu__grid">
            {data.items.map((item, i) => (
              <div className="menu__cell" key={`${item.title}-${i}`}>
                <div className="menu__item">
                  {item.image && (
                    <img
                      className="menu__img"
                      src={item.image.src}
                      srcSet={item.image.srcSet}
                      alt={item.title}
                      width="360"
                      height="270"
                      loading="lazy"
                    />
                  )}
                  <div className="menu__row">
                    <h4 className="menu__title">{item.title}</h4>
                    <div className="menu__price-wrap"><div className="menu__price">{item.price}</div></div>
                  </div>
                  <div className="menu__desc">
                    <p><a href={item.link.href} target="_blank" rel="noopener noreferrer">{item.link.label}</a></p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="grid menu__foot">
          <div className="cell menu__foot-cell"><p className="menu__footnote">{data.footnote}</p></div>
        </div>
      </div>
    </section>
  );
}
