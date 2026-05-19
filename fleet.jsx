// fleet.jsx — FleetCard component used by kollektion/brand views

function FleetCard({ car, index, onNavigate }) {
  return (
    <article
      className="flcard"
      onClick={() => onNavigate('detail', car.id)}>
      <div className="flcard-img">
        <img src={car.card} alt={car.model} loading="lazy" />
        <span className="flcard-cat">{car.category}</span>
      </div>
      <div className="flcard-body">
        <div className="flcard-row">
          <h3 className="flcard-name">{car.name} <em>{car.model}</em></h3>
          <span className="flcard-no">/ {car.no}</span>
        </div>
        <div className="flcard-specs">
          <span><b>{car.specs.ps}</b> PS</span>
          <span><b>{car.specs.zeroToHundred.toFixed(1)}</b>s · 0–100</span>
          <span><b>{car.specs.topSpeed}</b> km/h</span>
        </div>
        <div className="flcard-foot">
          <div className="flcard-price">
            <small>ab / 24h</small>
            CHF {car.pricePerDay.toLocaleString('de-CH')}
          </div>
          <span className="btn-icon" data-cursor="hover"><ArrowDiag size={14} /></span>
        </div>
      </div>
    </article>
  );
}

window.FleetCard = FleetCard;
