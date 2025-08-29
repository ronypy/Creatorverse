# WEB103 Prework - Creatorverse

Submitted by: **Md Rakibul Hasan**

About this web app: **Creatorverse is a small React frontend that lets you save, view, edit, and delete your favorite content creators (streamers, YouTubers, Instagrammers, etc.). It uses Supabase as the backend and demonstrates basic CRUD operations and routing.**

Time spent: **10** hours

## Required Features

The following **required** functionality is completed:

- [x] **A logical component structure in React is used to create the frontend of the app** (`src/components`, `src/pages`, `src/client.js`)
- [x] **At least five content creators are displayed on the homepage of the app** (the app seeds sample creators when the DB is empty)
- [x] **Each content creator item includes their name, a link to their channel/page, and a short description of their content** (rendered in `src/components/Card.jsx`)
- [x] **API calls use the async/await design pattern via Axios or fetch()** (Supabase client calls use async/await)
- [x] **Clicking on a content creator item takes the user to their details page, which includes their name, url, and description** (`src/pages/ViewCreator.jsx`)
- [x] **Each content creator has their own unique URL** (routes under `/creators/:id`)
- [x] **The user can edit a content creator to change their name, url, or description** (`src/pages/EditCreator.jsx`)
- [x] **The user can delete a content creator** (Delete button on the card calls Supabase delete)
- [x] **The user can add a new content creator by entering a name, url, or description and then it is displayed on the homepage** (`src/pages/AddCreator.jsx`)

The following **optional** features are implemented:

- [ ] Picocss is used to style HTML elements
- [x] The content creator items are displayed in a creative format, like cards instead of a list
- [x] An image of each content creator is shown on their content creator card (optional field `imageURL` supported)

The following **additional** features are implemented:

- [x] Realtime subscription to the `creators` table so the homepage updates when the DB changes
- [x] A demo seed button on the homepage to populate 5 sample creators for quick testing
- [x] Debug panel on the homepage showing the raw JSON returned from Supabase and last-load timestamp to help with troubleshooting

## Video Walkthrough

Here's a walkthrough of implemented required features:

<img src='demo.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />

## Notes

- The app uses `src/client.js` to create the Supabase client; make sure your Supabase URL and anon key are correct.
- The Supabase table used is `creators`. Each row should contain fields at least: `name`, `url`, `description`. An optional `imageURL` field is supported.
- Some Supabase projects may use a different primary key name than `id`. The frontend contains fallbacks to locate rows when the primary key is named differently, and will attempt to find rows by matching any field value to the route param if necessary.
- If you do not see newly-created rows immediately, check the browser console for messages under the `ShowCreators` debug panel (there is a "Debug: raw creators JSON" expandable panel on the homepage).
- If you are using Row-Level Security (RLS) in Supabase, ensure the anon/public key has permission to read/write the `creators` table or adjust policies appropriately.



## License

Copyright [2025] [replace-with-your-name]

Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except in compliance with the License. You may obtain a copy of the License at

> http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.
