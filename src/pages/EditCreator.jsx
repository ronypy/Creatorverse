import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../client'

export default function EditCreator() {
	const { id } = useParams()
	const [creator, setCreator] = useState(null)
	const [notFound, setNotFound] = useState(false)
	const [name, setName] = useState('')
	const [url, setUrl] = useState('')
	const [description, setDescription] = useState('')
	const [imageURL, setImageURL] = useState('')
	const navigate = useNavigate()
	const [saving, setSaving] = useState(false)
	const [updateError, setUpdateError] = useState(null)
	const [updateSuccess, setUpdateSuccess] = useState(false)

	useEffect(() => {
		async function load() {
			try {
				const { data, error } = await supabase.from('creators').select('*').filter('id', 'eq', id).maybeSingle()
				if (error) throw error
				if (data) {
					setCreator(data)
					setName(data.name)
					setUrl(data.url)
					setDescription(data.description)
					setImageURL(data.imageURL || '')
					return
				}
				// fallback: scan all rows and match any value equal to id
				const { data: list, error: listErr } = await supabase.from('creators').select('*')
				if (listErr) return console.error(listErr)
				const found = list.find((r) => Object.values(r).some((v) => String(v) === String(id)))
				if (!found) {
					setNotFound(true)
					return
				}
				setCreator(found)
				setName(found.name)
				setUrl(found.url)
				setDescription(found.description)
				setImageURL(found.imageURL || '')
			} catch (err) {
				console.error('Initial fetch failed, attempting fallback scan', err)
				try {
					const { data: list, error: listErr } = await supabase.from('creators').select('*')
					if (listErr) {
						console.error('Fallback scan error', listErr)
						setNotFound(true)
						return
					}
					const found = list.find((r) => Object.values(r).some((v) => String(v) === String(id)))
					if (!found) {
						setNotFound(true)
						return
					}
					setCreator(found)
					setName(found.name)
					setUrl(found.url)
					setDescription(found.description)
					setImageURL(found.imageURL || '')
				} catch (fallbackErr) {
					console.error('Fallback scan failed', fallbackErr)
					setNotFound(true)
				}
			}
		}
		load()
	}, [id])

	if (notFound) return <p>Creator not found.</p>
	if (!creator) return <p>Loading...</p>

	async function handleSubmit(e) {
		e.preventDefault()
		const payload = { name, url, description, imageURL }
		setSaving(true)
		setUpdateError(null)
		setUpdateSuccess(false)
		try {
			// determine which primary key field this row uses
			const pkField = creator?.id ? 'id' : creator?.creator_id ? 'creator_id' : Object.keys(creator)[0]
			const pkValue = creator[pkField]
			console.log('Updating creator', { pkField, pkValue, payload })
			const { data, error } = await supabase.from('creators').update(payload).eq(pkField, pkValue).select().maybeSingle()
			if (error) throw error
			console.log('Update response', data)
			setUpdateSuccess(true)
			// navigate to the updated creator's view using the primary key value
			navigate(`/creators/${pkValue}`)
		} catch (err) {
			console.error('Update failed', err)
			setUpdateError(String(err))
		} finally {
			setSaving(false)
		}
	}

	return (
		<section>
			<h2>Edit Creator</h2>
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
				<button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
				{updateError && <div style={{ color: 'salmon' }}>Error: {updateError}</div>}
				{updateSuccess && <div style={{ color: 'lightgreen' }}>Saved successfully</div>}
			</form>
		</section>
	)
}
