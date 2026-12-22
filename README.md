# Next functions

[日本語](README.ja.md)

A plugin for [Crescode](https://github.com/H0td0gd0g/crescode). Marks functions you can start now, because everything they call is done.

![Functions that can be started now have a frame around them](docs/images/en.png)

## Install

1. Download [next-functions.zip](https://github.com/CrescodePlugins/next-functions/releases/latest/download/next-functions.zip)
2. In Crescode, open "…" at the top right, choose Plugins, then Add from file, and pick the ZIP as it is

## Develop

```sh
node --test       # needs Node.js 20 or later
python3 pack.py   # makes the ZIP in dist
```

To write a plugin of your own, start from [plugin-template](https://github.com/CrescodePlugins/plugin-template).

## License

[Apache License 2.0](LICENSE)
