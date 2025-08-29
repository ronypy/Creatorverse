import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../client'

export default function AddCreator() {
	const [name, setName] = useState('')
	const [url, setUrl] = useState('')
	const [description, setDescription] = useState('')
	const [imageURL, setImageURL] = useState('')
	const navigate = useNavigate()

	async function handleSubmit(e) {
		e.preventDefault()
		const payload = { name, url, description, imageURL }
		const { data, error } = await supabase.from('creators').insert(payload).select().single()
		if (error) {
			console.error('Insert error', error)
			return
		}
		// data may contain the new row with a primary key under an unknown name
		const pk = data?.id ? data.id : data?.creator_id ? data.creator_id : data ? data[Object.keys(data)[0]] : null
		if (pk) navigate(`/creators/${pk}`)
		else navigate('/')
	}

	return (
		<section>
			<h2>Add Creator</h2>
			<form onSubmit={handleSubmit} className="form">
				<label>
					Name
					<input value={name} onChange={(e) => setName(e.target.value)} required />
				</label>
				<label>
					URL
					<input value={url} onChange={(e) => setUrl(e.target.value)} required />
				</label>
				<label>
					Description
					<textarea value={description} onChange={(e) => setDescription(e.target.value)} required />
				</label>
				<label>
					Image URL (optional)
					<input value={imageURL} onChange={(e) => setImageURL(e.target.value)} />
				</label>
				<button type="submit">Add</button>
			</form>
		</section>
	)
}
