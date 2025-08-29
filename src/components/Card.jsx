import { Link } from 'react-router-dom'

export default function Card({ creator, onDelete }) {
	// pick a primary-key-like value to use in routes: prefer id, then creator_id, otherwise first field value
	const pkValue = creator?.id ?? creator?.creator_id ?? creator?.[Object.keys(creator || {})[0]]

	return (
		<article className="card">
			{creator.imageURL && (
				<img src={creator.imageURL} alt={creator.name} className="card-image" />
			)}
			<div className="card-body">
				<h3>
					<Link to={`/creators/${pkValue}`}>{creator.name}</Link>
				</h3>
				<p className="card-desc">{creator.description}</p>
				<p>
					<a href={creator.url} target="_blank" rel="noreferrer">Visit</a>
				</p>
				<div className="card-actions">
					<Link to={`/creators/${pkValue}/edit`}>Edit</Link>
					<button onClick={() => onDelete && onDelete(creator)}>Delete</button>
				</div>
			</div>
		</article>
	)
}
