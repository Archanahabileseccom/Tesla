import "./FlipCard.css";

function FlipCard({ className = "", details, children, id, style }) {
	return (
		<article id={id} style={style} className={`flip-card${className ? ` ${className}` : ""}`}>
			<div className="flip-card-inner">
				<div className="flip-card-face flip-card-front">
					{children}
					{details != null && <div className="flip-card-details">{details}</div>}
				</div>
			</div>
		</article>
	);
}

export default FlipCard;
