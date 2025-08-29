import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../client'

export default function ViewCreator() {
	const { id } = useParams()
	const [creator, setCreator] = useState(null)
	const [notFound, setNotFound] = useState(false)

	useEffect(() => {
		async function load() {
			// fetch by equality on whatever primary key value is provided in the URL param
			// if the table doesn't have `id` as a column, this still works because id is the param value
			const { data, error } = await supabase.from('creators').select('*').filter('id', 'eq', id).maybeSingle()
			if (error) {
				console.error('View fetch error, trying a fallback by primary key name', error)
				// fallback: try selecting rows and find one that has any value equal to id
				const { data: list, error: listErr } = await supabase.from('creators').select('*')
				if (listErr) return console.error(listErr)
				const found = list.find((r) => Object.values(r).some((v) => String(v) === String(id)))
				setCreator(found || null)
				if (!found) setNotFound(true)
				return
			}
			setCreator(data)
		}
		load()
	}, [id])

	if (notFound) return <p>Creator not found.</p>
	if (!creator) return <p>Loading...</p>

	return (
		<article>
			<h2>{creator.name}</h2>
			{creator.imageURL && <img src={creator.imageURL} alt={creator.name} />}
			<p>{creator.description}</p>
			<p>
				<a href={creator.url} target="_blank" rel="noreferrer">Visit</a>
			</p>
					<p>
						{/* compute pk value like in Card */}
						<Link to={`/creators/${creator.id ?? creator.creator_id ?? creator?.[Object.keys(creator)[0]]}/edit`}>Edit</Link>
					</p>
		</article>
	)
}
