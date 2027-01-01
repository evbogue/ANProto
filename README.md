<img src='https://raw.githubusercontent.com/evbogue/wiredove/master/doveorange_sm.png' style='width: 75px; height: 75px;' />

# ANProto

> **The website in this repository is no longer in use.** That covers `serve.js`,
> `try_app.js`, `media_app.js` and the other page and demo files.
> [anproto.com](https://anproto.com) now runs
> [ANProto App](https://anproto.com/#git/KVK0yrjwSZEeGtWjBKXw-nqnbv0jP95DzDr2u24l9Uo).
> The protocol library (`an.js` and `lib/`) is still in use.

the **A**uthenticated and **N**on-networked protocol or **AN**other protocol

ed25519 keypairs sign timestamp + hash in base64

***

[anproto.com](https://anproto.com)

+ [JavaScript implementation](https://github.com/evbogue/anproto) [by Evbogue]
+ [Golang implementation](https://github.com/vic/goan) [by Vic]
+ [Rust implementation](https://github.com/vic/anproto-rs/) [by Vic]
+ [Python implementation](https://github.com/macauleyjustin/ANproto-Python) [by Justin]
  
try it at [anproto.com](https://anproto.com/) or [wiredove.net](https://wiredove.net/)

***

### What is ANProto?

+ ANProto is the spiritual successor to [secure-scuttlebot](https://scuttlebot.io), but without all of the extra stuff that is difficult to maintain. 
+ ANProto is an attempt to argue that [ATProto](https://atproto.com) is too involved in it's own networking infrastructure to be usefully decentralized. 
+ ANProto operates under the working theory that [Nostr](https://fiatjaf.com/nostr.html) will never reach anyone besides Bitcoiners. 

***

### Bring your own network!

ANProto works over any networking stack. Open the messages from your URL bar! Email them to your friends! Load them on a USB stick an slingshot them over a river! ANProto is non-networked, so you can send and retrieve the messages anyway you want. Try the fetch API or Websockets if you want a good place to start. But maybe dork out trying to send ANProto messages via Bluetooth, LoRa, or sync them via local wifi like you did with Scuttlebot!

***

### the JavaScript library!

use Deno or your browser

```
import { an } from './an.js'

console.log(await an.gen())
// BSY7/er4VJIu08o39NaRAiPY/MAvd7oQhlGCRDABjYU=tQa03kqUWG3VtHZ98++lHFBeQ4JKZwuTH2CjC/K6P8EFJjv96vhUki7Tyjf01pECI9j8wC93uhCGUYJEMAGNhQ==

console.log(await an.hash('Hello World'))
// pZGm1Av0IEBKARczz7exkNYsZb8LzaMrV7J32a2fFG4=

console.log(await an.sign(hash, await a.gen()))
// BSY7/er4VJIu08o39NaRAiPY/MAvd7oQhlGCRDABjYU=yVpD8i7d3d4dls3YThEg1x1vSdmqeEweV4e4Ejl/8yPoVG7JR0YAKDPagQOgxXMrlCVLNNqvlNvj4xRDOYDLBjE3NTUxOTc4NDEzMTlwWkdtMUF2MElFQktBUmN6ejdleGtOWXNaYjhMemFNclY3SjMyYTJmRkc0PQ==

console.log(await an.open('BSY7/er4VJIu08o39NaRAiPY/MAvd7oQhlGCRDABjYU=yVpD8i7d3d4dls3YThEg1x1vSdmqeEweV4e4Ejl/8yPoVG7JR0YAKDPagQOgxXMrlCVLNNqvlNvj4xRDOYDLBjE3NTUxOTc4NDEzMTlwWkdtMUF2MElFQktBUmN6ejdleGtOWXNaYjhMemFNclY3SjMyYTJmRkc0PQ=='))

//1755197841319pZGm1Av0IEBKARczz7exkNYsZb8LzaMrV7J32a2fFG4=
```

---

MIT

### Updating bundled dependencies

APDS and ANProto App bundle the record API from `lib/record.js`, and ANProto
App and the APDS CLI bundle the AndFS core. Consumers declare full source commits and
file mappings in their `vendor-pins.json`. With the source repositories
checked out alongside the consumer, run these commands from the ANProto checkout:

```sh
node scripts/vendor.mjs check ../ANapp/vendor-pins.json
node scripts/vendor.mjs check ../apds/vendor-pins.json
node scripts/vendor.mjs check ../apds/cli/vendor-pins.json
```

To bump a dependency, edit its revision in the consumer's manifest and run the
same command with `update`. Review the changed files and run the consumer's
checks before committing. For ANProto App, also build the current frontend with
`npm --prefix ../ANapp/anproto-app run build`.

## Get the source

Clone the signed source history with Git:

```sh
git clone https://anproto.com/git/9llnoSABm4VzDAYbxiZea6H7c3JtIGZRadKeI-ExfwY.git anproto
```

With a local APDS relay and the `git-remote-anproto` helper from [APDS](https://anproto.com/#git/ED1ltVKDC7TuRI-AW32V24gOIWuQ8_gVEa_KHHe3Jsg),
clone, pull and push directly between ANProto peers:

```sh
git clone anproto://9llnoSABm4VzDAYbxiZea6H7c3JtIGZRadKeI-ExfwY anproto
```
