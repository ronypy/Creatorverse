import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { supabase } from '../client'
import Card from '../components/Card'

export default function ShowCreators() {
	const [creators, setCreators] = useState([])
	const [loading, setLoading] = useState(true)
	const location = useLocation()
	const [lastLoadedAt, setLastLoadedAt] = useState(null)
	const [lastError, setLastError] = useState(null)

	async function loadCreators() {
		setLoading(true)
			try {
				const { data, error } = await supabase.from('creators').select('*')
				if (error) throw error
				console.log('Loaded creators:', data && data.length, data)
				setCreators(data || [])
				setLastError(null)
				setLastLoadedAt(new Date().toISOString())
			} catch (err) {
				console.error('Error loading creators', err)
				setLastError(String(err))
			}
		setLoading(false)
	}

			// Reload creators on mount and whenever the route/location changes.
			// Also subscribe to realtime changes so the list updates when the DB changes.
			useEffect(() => {
				loadCreators()

					const channel = supabase.channel('creators-updates')
						.on('postgres_changes', { event: '*', schema: 'public', table: 'creators' }, (payload) => {
							console.log('Realtime change detected, payload:', payload)
							loadCreators()
						})
						.subscribe()

				return () => {
					// unsubscribe cleanup
					try {
						supabase.removeChannel(channel)
					} catch (e) {
						// fallback: try to unsubscribe
						console.warn('Error removing supabase channel', e)
					}
				}
			}, [location])


	async function handleDelete(creator) {
			const confirmed = window.confirm('Delete this creator?')
			if (!confirmed) return

			// determine primary key field to use for deletion
			const pk = creator.id ? 'id' : creator.creator_id ? 'creator_id' : Object.keys(creator)[0]
			const pkValue = creator[pk]
			const { error } = await supabase.from('creators').delete().eq(pk, pkValue)
			if (error) {
				console.error('Delete failed', error)
				return
			}
			setCreators((prev) => prev.filter((c) => c[pk] !== pkValue))
		}

		const sampleCreators = [
			{ id: 's1', name: 'Streamer One', url: 'https://twitch.tv/streamerone', description: 'FPS and chill', imageURL: '' },
			{ id: 's2', name: 'Coder Cat', url: 'https://youtube.com/c/codercat', description: 'Live coding and tutorials', imageURL: '' },
			{ id: 's3', name: 'Travel Tina', url: 'https://instagram.com/traveltina', description: 'Tiny travel vlogs', imageURL: '' },
			{ id: 's4', name: 'Music Mike', url: 'https://youtube.com/musicmike', description: 'Indie music content', imageURL: '' },
			{ id: 's5', name: 'Design Deb', url: 'https://twitter.com/designdeb', description: 'Design tips and UI', imageURL: '' },
		]

		async function seedSample() {
			const payload = sampleCreators.map((c) => ({ name: c.name, url: c.url, description: c.description, imageURL: c.imageURL }))
			const { error } = await supabase.from('creators').insert(payload)
			if (error) return console.error('Seed failed', error)
			loadCreators()
		}

		return (
				<section>
					<h2>All Creators</h2>
					<div style={{ padding: '0 2rem' }}>
						<small>Last loaded: {lastLoadedAt ?? 'never'}</small>
						{lastError && (
							<div style={{ color: 'salmon' }}>
								<strong>Last error:</strong> {lastError}
							</div>
						)}
					</div>

					{loading && <p>Loading...</p>}

					{!loading && creators.length === 0 && (
						<>
							<p>No creators yet. You can seed sample creators for demo.</p>
							<button onClick={seedSample}>Seed sample creators</button>
							<div className="grid">
								{sampleCreators.map((c) => (
									<Card key={c.id} creator={c} onDelete={() => {}} />
								))}
							</div>
						</>
					)}

					<div className="grid">
						{creators.map((c) => (
							<Card key={c.id} creator={c} onDelete={handleDelete} />
						))}
					</div>

					<details style={{ padding: '1rem 2rem' }}>
						<summary>Debug: raw creators JSON</summary>
						<pre style={{ maxHeight: 240, overflow: 'auto' }}>{JSON.stringify(creators, null, 2)}</pre>
					</details>
				</section>
		)
}
