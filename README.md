# ZOMBIE DOMINION — v0.2.0 Online Test Alpha

A mobile-first game prototype plus an included Node.js backend for multiplayer feature testing.

## Game features
- Buildings, soldier and research progression (local browser save)
- Online guest sessions and shared player list
- Create the first clan; creator becomes Leader; up to 100 members
- Join clan by Clan ID
- PvP test battles calculated on server
- Shared World Boss HP and damage ranking
- Server-validated one-time gift code redemption

## Start backend
See `server/README.md`. Install Node.js 20+, run `npm install` inside `server`, set `GUEST_SECRET`, then `npm start`.

## Test client
Serve the project folder with a local static server (for example `npx http-server .`) or open `index.html` for local-only tabs. In the Online tab, enter the backend URL. For multiple devices on the same Wi-Fi, use the computer's LAN IP, not localhost.

## Important
Online features require the backend process to be running and reachable. Internet multiplayer requires deployment to an internet-accessible host with HTTPS. This package does not contain a deployed live server. Building/troop/research progression remains local in this alpha; online syncing is a later integration step. SAR gift rewards are test-only.

## Target device
Primary test: realme C85 Pro, Android 16 / realme UI 7.0, Snapdragon 685, 8 GB physical RAM.
