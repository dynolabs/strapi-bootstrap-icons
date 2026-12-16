<p align="center">
     <img src="https://raw.githubusercontent.com/dovespire/strapi-bootstrap-icons/main/screenshot/strapi-bootstrap-icons.png" alt="Bootstrap Icons" width="100">
</p>

<h1 align="center">
  Bootstrap Icons for Strapi
</h1>

<p align="center">Plugin for adding bootstrap icons to <a href="https://strapi.io/" target="_blank">Strapi</a>.</p>

<p align="center">
  <a href="https://www.npmjs.com/package/strapi-bootstrap-icons">
    <img src="https://img.shields.io/npm/v/strapi-bootstrap-icons" alt="Version">
    <img src="https://img.shields.io/npm/l/strapi-bootstrap-icons" alt="License">
  </a>
</p>

Strapi Bootstrap Icons Plugin is a custom plugin for Strapi that allows to use [Bootstrap Icons](https://icons.getbootstrap.com/) for your content.

## ✅ Compatibility

| Plugin version | Strapi version | Node.js |
| -------------- | -------------- | ------- |
| 1.1.0 or later | 5.x (5.15.1+)  | 18 – 26 (Strapi 5.66 itself needs 22.19+) |
| 1.0.x          | 4.x            | 16 – 20 |

## ⚙️ Installation

To install the Strapi Bootstrap Icons, simply run one of the following command:

```
npm install strapi-bootstrap-icons
```

```
yarn add strapi-bootstrap-icons
```

## ⚡️ Usage

After installation you will find the `Bootstrap Icon` at the custom fields section of the content-type builder.

![strapi bootstrap icons](https://raw.githubusercontent.com/dovespire/strapi-bootstrap-icons/main/screenshot/screenshot-1.png)

Now you can define the field attributes. `Bootstrap Icon` field allows you to select a response type for the field value in 3 formats.

- Base64
- SVG
- CSS Class

![strapi bootstrap icons](https://raw.githubusercontent.com/dovespire/strapi-bootstrap-icons/main/screenshot/screenshot-2.png)

Now You can create new records via the Admin panel with selecting your preferred bootstrap icons.

The icon name (for example `alarm`) is what gets stored. It is converted to the selected response format only in public API responses (REST, GraphQL and custom routes), including icons inside components, dynamic zones and populated relations. The admin panel and server-side code that runs outside a request (for example `strapi.documents(...)` in a cron job) always see the stored icon name; use `strapi.plugin('strapi-bootstrap-icons').service('service').formatIcon(name, format)` there if you need the converted value.

![strapi bootstrap icons](https://raw.githubusercontent.com/dovespire/strapi-bootstrap-icons/main/screenshot/screenshot-3.png)

![strapi bootstrap icons](https://raw.githubusercontent.com/dovespire/strapi-bootstrap-icons/main/screenshot/screenshot-4.png)

## ⬆️ Upgrading from 1.0.x (Strapi 4)

- Version 1.1.0 and later require Strapi 5. On Strapi 4, stay on 1.0.x: `npm install strapi-bootstrap-icons@1.0.4`.
- Values are only converted for public API requests. In 1.0.x they were converted for every query whose result had no `updatedBy` (which also included server-side queries).

## 🖥️ Demo

![strapi bootstrap icons demo](https://raw.githubusercontent.com/dovespire/strapi-bootstrap-icons/main/screenshot/demo.gif)

## 👍 Contribute

If you want to say **Thank You** and/or support the active development of `Strapi Boostrap Icons`:

1. Add a [GitHub Star](https://github.com/dovespire/strapi-bootstrap-icons/stargazers) to the project.
2. Support the project by donating a [cup of coffee](https://buymeacoff.ee/dulajdeshan).

## 🧾 License

This plugin is licensed under the MIT License. See the [LICENSE](https://github.com/dovespire/strapi-bootstrap-icons/blob/main/LICENSE) file for more information.
