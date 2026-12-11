---
title: "Lastfm"
---

You can use the Lastfm variable to display the most recent song scrobbled to a Last.fm account. This is useful when you use a scrobbling tool or enable scrobbling to Last.fm in Spotify and want viewers to know what track is playing on your stream.

### Getting an API key

The Lastfm variable uses your own Last.fm API key:

1. Sign in to Last.fm and [create an API account](https://www.last.fm/api/account/create). Only the application name is required.
2. Copy the **API key** it shows you (not the shared secret).
3. Put the key right after the username in the variable, as shown below.

Anyone who can see your commands can see the key. It can only read public Last.fm data.

### Normal Usage

> $(lastfm `username` `api key`)

`username` is the username being looked up on Last.fm

`api key` is your Last.fm API key

#### Example for Normal Usage

> $(lastfm night 0123456789abcdef0123456789abcdef)

would result in

> The Reason by Hoobastank

### Advanced Usage

> $(lastfm `username` `api key` "`formatted string`")

`username` is the username being looked up on Last.fm

`api key` is your Last.fm API key

`formatted string` is a string with the following mustache-tagged parameters:

* *artist* - The artist of the most recent scrobbled track
* *title* - The title of the most recent scrobbled track
* *url* - A link to the most recent scrobbled track on Last.fm

#### Example Usage

> $(lastfm night 0123456789abcdef0123456789abcdef "{'{{'}title{'}}'}} by {'{{'}artist{'}}'}} - {'{{'}url{'}}'}}")

would result in

> The Reason by Hoobastank - http://www.last.fm/music/Hoobastank/_/The+Reason

## Last.fm + Spotify

A lot of streamers use Spotify for music on stream. If this is the case for you, you may want to connect your Spotify to Last.fm. You can do this in the Spotify settings:

1. Open Spotify settings
2. Scroll to Last.fm section
3. Click the "Connect to Last.fm" button to connect your Last.fm account to Spotify
4. Get a Last.fm API key (see above)
5. Add a Nightbot command to show the most recent scrobbled song (shown under Examples below)

## Examples

#### Adding a command to show chatters what song you're listening to on stream (if you're scrobbling songs to Last.fm)

> !commands add !song $(lastfm `username` `api key`)